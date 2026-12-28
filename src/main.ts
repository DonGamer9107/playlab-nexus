import './styles.css';
import * as THREE from 'three';
import {
  ACHIEVEMENTS,
  type AppState,
  FUTURE_EXPERIENCES,
  type GameContext,
  type GameModule,
  type GraphicsQuality,
  type HudSnapshot,
  type RewardBreakdown,
  TRIAL_MANIFESTS,
  type TrialId,
  type TrialRecord,
  type TrialResult,
} from './types';
import { AudioService } from './services/audio';
import { InputManager } from './services/inputManager';
import { AVATAR_ACCESSORIES, AVATAR_COLORS, ProfileService } from './services/profile';
import { type HubInteractTarget, NexusHubWorld } from './hub/nexusHub';
import { SkyboundCircuitModule } from './games/skybound';
import { LooplineModule } from './games/loopline';
import { CubeStackModule } from './games/cubestack';
import { BounceReactorModule } from './games/bounceReactor';
import { DriftCityModule } from './games/driftCity';
import { ZombieOutbreakModule } from './games/zombieOutbreak';

const CORE_TRIAL_IDS: TrialId[] = ['skybound', 'loopline', 'cubestack'];
const ALL_PLAYABLE_IDS: TrialId[] = ['driftcity', 'zombies', 'skybound', 'loopline', 'cubestack', 'bounce'];
const EMPTY_TRIAL_RECORD: TrialRecord = {
  completed: false,
  bestScore: 0,
  bestTimeMs: null,
  bestMedal: 'none',
  bestCollectibles: 0,
  attempts: 0,
  lastPlayedAt: null,
};

type HubPanel = 'none' | 'library' | 'profile' | 'avatar' | 'settings' | 'future';

class PlaylabApp {
  private canvas: HTMLCanvasElement;
  private uiRoot: HTMLDivElement;
  private renderer: THREE.WebGLRenderer;
  private profileService = new ProfileService();
  private inputManager = new InputManager();
  private audio: AudioService;
  private hub: NexusHubWorld;

  private state: AppState = 'BOOT';
  private activePanel: HubPanel = 'none';
  private libraryTab: 'all' | 'featured' | 'completed' | 'locked' | 'recent' = 'all';
  private librarySearch = '';
  private futureDetail: { title: string; genre: string; subtitle: string } | null = null;
  private confirmReset = false;

  private pendingTrialId: TrialId | null = null;
  private activeModule: GameModule | null = null;
  private activeHud: HudSnapshot | null = null;
  private lastResult: TrialResult | null = null;
  private lastReward: RewardBreakdown | null = null;
  private toasts: { id: number; message: string; tone: 'info' | 'success' | 'warn'; expires: number }[] = [];
  private toastSeq = 1;

  private lastFrameTime = performance.now();
  private rafId = 0;
  private lastPromptKey = '';

  constructor() {
    const canvas = document.getElementById('game-canvas') as HTMLCanvasElement | null;
    const uiRoot = document.getElementById('ui-root') as HTMLDivElement | null;
    if (!canvas || !uiRoot) throw new Error('Missing #game-canvas or #ui-root');
    this.canvas = canvas;
    this.uiRoot = uiRoot;

    this.audio = new AudioService(this.profileService.get().settings);
    this.renderer = new THREE.WebGLRenderer({ canvas: this.canvas, antialias: true, powerPreference: 'high-performance' });
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.12;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.applyGraphicsQuality(this.profileService.get().settings.graphicsQuality);
    this.renderer.setSize(window.innerWidth, window.innerHeight);

    this.hub = new NexusHubWorld(this.canvas, this.audio, () => this.profileService.get());

    window.addEventListener('resize', this.onResize);
    window.addEventListener('keydown', this.onGlobalKey);
    document.addEventListener('visibilitychange', this.onVisibility);

    this.state = 'TITLE';
    this.renderUi();
    this.loop(performance.now());
  }

  private applyGraphicsQuality(q: GraphicsQuality): void {
    const dpr = window.devicePixelRatio || 1;
    const cap = q === 'low' ? 1 : q === 'medium' ? 1.5 : 2;
    this.renderer.setPixelRatio(Math.min(dpr, cap));
    this.renderer.shadowMap.enabled = q !== 'low';
  }

  private onResize = (): void => {
    const w = window.innerWidth;
    const h = window.innerHeight;
    this.renderer.setSize(w, h);
    this.hub.resize(w, h);
    this.activeModule?.resize(w, h);
  };

  private onVisibility = (): void => {
    if (document.hidden && this.state === 'TRIAL_PLAYING') {
      this.pauseTrial();
    }
  };

  private onGlobalKey = (e: KeyboardEvent): void => {
    if (document.activeElement instanceof HTMLInputElement || document.activeElement instanceof HTMLTextAreaElement) return;
    if (e.code === 'Escape') {
      if (this.state === 'TRIAL_PLAYING') {
        this.pauseTrial();
      } else if (this.state === 'PAUSED') {
        this.resumeTrial();
      } else if (this.state === 'HUB' && this.activePanel !== 'none') {
        this.activePanel = 'none';
        this.confirmReset = false;
        this.hub.setActive(true, false);
        this.renderUi();
      } else if (this.state === 'BRIEFING') {
        this.state = 'HUB';
        this.hub.setActive(true, false);
        this.renderUi();
      }
      return;
    }

    if (e.code === 'KeyE' && !e.repeat && this.state === 'HUB' && this.activePanel === 'none') {
      if (this.inputManager.shouldSuppressGameplay(e)) return;
      const target = this.hub.getInteractTarget();
      if (target) this.activateHubTarget(target);
    }
  };

  private notify(message: string, tone: 'info' | 'success' | 'warn' = 'info'): void {
    const id = this.toastSeq++;
    this.toasts.push({ id, message, tone, expires: performance.now() + 3400 });
    this.renderToasts();
  }

  private renderToasts(): void {
    const stack = this.uiRoot.querySelector('.toast-stack');
    if (!stack) return;
    stack.innerHTML = this.toasts
      .map((t) => `<div class="toast ${t.tone}">${this.esc(t.message)}</div>`)
      .join('');
  }

  private esc(str: string): string {
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  private enterHub(): void {
    this.audio.unlock();
    this.audio.playPortal();
    this.disposeActiveModule();
    this.activePanel = 'none';
    this.confirmReset = false;
    this.state = 'HUB';
    this.inputManager.setContext('hub');
    this.hub.setActive(true, false);
    this.hub.syncVisualsFromProfile();
    this.renderUi();
  }

  private activateHubTarget(target: HubInteractTarget): void {
    this.audio.unlock();
    if (target.kind === 'portal') {
      this.openBriefing(target.trialId);
    } else if (target.kind === 'board') {
      this.openHubPanel('library');
    } else if (target.kind === 'trophy') {
      this.openHubPanel('profile');
    } else if (target.kind === 'avatar') {
      this.openHubPanel('avatar');
    } else if (target.kind === 'core') {
      if (target.ready) {
        this.triggerFinale();
      } else {
        this.openHubPanel('library');
      }
    } else if (target.kind === 'future') {
      this.futureDetail = { title: target.title, genre: target.genre, subtitle: target.subtitle };
      this.openHubPanel('future');
    }
  }

  private openHubPanel(panel: HubPanel): void {
    this.audio.playClick();
    this.activePanel = panel;
    this.inputManager.setContext(panel === 'none' ? 'hub' : 'menu');
    this.confirmReset = false;
    this.hub.setActive(true, panel !== 'none');
    this.renderUi();
  }

  private openBriefing(trialId: TrialId): void {
    this.audio.playClick();
    this.pendingTrialId = trialId;
    this.activePanel = 'none';
    this.state = 'BRIEFING';
    this.hub.setActive(true, true);
    this.renderUi();
  }

  private launchTrial(trialId: TrialId): void {
    this.audio.unlock();
    this.audio.playPortal();
    this.disposeActiveModule();

    const unlocked = this.profileService.recordPortalEntry(trialId);
    if (unlocked.length > 0) {
      this.notify('Achievement unlocked: First Portal!', 'success');
    }

    this.state = 'TRIAL_LOADING';
    this.inputManager.setContext('menu');
    this.activePanel = 'none';
    this.hub.setActive(false, true);

    const ctx: GameContext = {
      audio: this.audio,
      getSettings: () => this.profileService.get().settings,
      onHudUpdate: (snapshot) => {
        this.activeHud = snapshot;
        this.updateTrialHudDom();
      },
      onComplete: (result) => {
        this.lastResult = result;
        this.lastReward = this.profileService.submitTrialResult(result);
        if (!this.profileService.lastSaveOk) {
          this.notify('Warning: local save failed. Progress is kept in memory only.', 'warn');
        }
        this.hub.syncVisualsFromProfile();
        this.state = 'RESULTS';
        this.inputManager.setContext('menu');
        this.activeModule?.pause();
        this.renderUi();
      },
      onNotify: (msg, tone) => this.notify(msg, tone),
      onRequestExit: () => this.enterHub(),
      canvas: this.canvas,
      renderer: this.renderer,
    };

    const mod: GameModule =
      trialId === 'skybound'
        ? new SkyboundCircuitModule()
        : trialId === 'loopline'
        ? new LooplineModule()
        : trialId === 'cubestack'
        ? new CubeStackModule()
        : trialId === 'bounce'
        ? new BounceReactorModule()
        : trialId === 'zombies'
        ? new ZombieOutbreakModule()
        : new DriftCityModule();

    this.activeModule = mod;
    this.pendingTrialId = trialId;
    try {
      if (mod.initialize) {
        mod.initialize(ctx);
      } else {
        mod.create(ctx);
      }
      mod.mount();
      mod.resize(window.innerWidth, window.innerHeight);
      mod.start();
      this.state = 'TRIAL_PLAYING';
      this.inputManager.setContext(trialId);
    } catch (err) {
      this.disposeActiveModule();
      this.state = 'ERROR';
      this.inputManager.setContext('menu');
      const msg = err instanceof Error ? err.message : 'Unable to launch trial module';
      this.notify(`Launch error: ${msg}`, 'warn');
    }
    this.renderUi();
  }

  private pauseTrial(): void {
    if (!this.activeModule) return;
    this.audio.playClick();
    this.activeModule.pause();
    this.state = 'PAUSED';
    this.inputManager.setContext('menu');
    this.renderUi();
  }

  private resumeTrial(): void {
    if (!this.activeModule) return;
    this.audio.playClick();
    this.activeModule.resume();
    this.state = 'TRIAL_PLAYING';
    if (this.pendingTrialId) this.inputManager.setContext(this.pendingTrialId);
    this.renderUi();
  }

  private restartTrial(): void {
    if (!this.activeModule) return;
    this.audio.playClick();
    this.activeModule.restart();
    this.state = 'TRIAL_PLAYING';
    this.renderUi();
  }

  private triggerFinale(): void {
    this.audio.playRestore();
    const unlocked = this.profileService.markNexusRestored();
    this.hub.triggerRestorationPulse();
    if (unlocked.length > 0) this.notify('Achievement unlocked: Nexus Restored!', 'success');
    this.state = 'FINALE';
    this.activePanel = 'none';
    this.hub.setActive(true, true);
    this.renderUi();
  }

  private disposeActiveModule(): void {
    if (this.activeModule) {
      this.activeModule.dispose();
      this.activeModule = null;
      this.activeHud = null;
    }
  }

  private loop = (now: number): void => {
    this.rafId = requestAnimationFrame(this.loop);
    const dt = Math.min(0.05, Math.max(0.001, (now - this.lastFrameTime) / 1000));
    this.lastFrameTime = now;

    // Expire old toasts
    if (this.toasts.length > 0) {
      const before = this.toasts.length;
      this.toasts = this.toasts.filter((t) => t.expires > now);
      if (this.toasts.length !== before) this.renderToasts();
    }

    if (this.state === 'TITLE' || this.state === 'INTRO' || this.state === 'FINALE') {
      this.hub.update(dt, true);
      this.renderer.render(this.hub.scene, this.hub.camera);
    } else if (this.state === 'HUB' || this.state === 'BRIEFING') {
      this.hub.update(dt, false);
      this.renderer.render(this.hub.scene, this.hub.camera);
      if (this.state === 'HUB' && this.activePanel === 'none') {
        this.updateInteractPromptDom();
      }
    } else if (this.activeModule) {
      if (this.state === 'TRIAL_PLAYING') {
        this.activeModule.update(dt);
      }
      this.renderer.render(this.activeModule.getScene(), this.activeModule.getCamera());
    }
  };

  private updateInteractPromptDom(): void {
    const slot = this.uiRoot.querySelector('#interact-slot');
    if (!slot) return;
    const t = this.hub.getInteractTarget();
    const key = t ? `${t.kind}:${t.title}:${t.subtitle}` : 'none';
    if (key === this.lastPromptKey) return;
    this.lastPromptKey = key;
    if (!t) {
      slot.innerHTML = '';
      return;
    }
    slot.innerHTML = `
      <div class="interact-prompt" id="btn-interact-zone" role="button" tabindex="0">
        <div class="keycap">E</div>
        <div>
          <div class="prompt-title">${this.esc(t.title)}</div>
          <div class="prompt-sub">${this.esc(t.subtitle)}</div>
        </div>
        <button class="btn btn-primary btn-sm" id="btn-interact-go">${this.esc(t.actionLabel)}</button>
      </div>
    `;
    const btn = slot.querySelector('#btn-interact-go');
    btn?.addEventListener('click', () => this.activateHubTarget(t));
  }

  private updateTrialHudDom(): void {
    const el = this.uiRoot.querySelector('#trial-hud-metrics');
    const objEl = this.uiRoot.querySelector('#trial-hud-obj');
    const hintEl = this.uiRoot.querySelector('#trial-hud-hint-box');
    const roomEl = this.uiRoot.querySelector('#trial-hud-room');
    const phaseEl = this.uiRoot.querySelector('#trial-hud-phase');
    const snap = this.activeHud;
    if (!snap || !el) return;
    if (objEl) objEl.textContent = snap.objective;
    if (roomEl) roomEl.textContent = snap.roomLabel ?? snap.title;
    if (phaseEl) {
      if (snap.phaseLabel) {
        phaseEl.innerHTML = `<span class="phase-chip" style="color:${snap.phaseColor ?? '#22d3ee'}">● ${this.esc(snap.phaseLabel)}</span>`;
      } else {
        phaseEl.innerHTML = '';
      }
    }
    el.innerHTML = snap.metrics
      .map(
        (m) => `
        <div class="stat-chip">
          <span class="stat-label">${this.esc(m.label)}</span>
          <span class="stat-val" style="${m.accent ? `color:${m.accent}` : ''}">${this.esc(m.value)}</span>
        </div>`
      )
      .join('');
    if (hintEl) {
      hintEl.innerHTML = snap.hintText
        ? `<div class="toast" style="margin-top:8px;max-width:340px">💡 ${this.esc(snap.hintText)}</div>`
        : '';
    }
  }

  private renderUi(): void {
    const p = this.profileService.get();
    const fragCount = CORE_TRIAL_IDS.filter((id) => Boolean(p.fragments[id])).length;
    this.lastPromptKey = '';

    if (this.state === 'TITLE') {
      const stripHtml = ALL_PLAYABLE_IDS.map((id) => {
        const m = TRIAL_MANIFESTS[id];
        const tag = id === 'driftcity' ? 'MAIN' : id === 'zombies' ? 'NEW' : m.difficulty.toUpperCase();
        return `
          <button class="title-world-card" type="button" data-title-world="${m.id}" style="border-bottom:3px solid ${m.accent}">
            <img src="${this.esc(m.coverImage)}" alt="${this.esc(m.title)}" />
            <div class="title-world-card-meta">
              <span class="title-world-card-tag" style="color:${m.accent}">${tag}</span>
              <span class="title-world-card-name">${this.esc(m.title)}</span>
            </div>
          </button>`;
      }).join('');

      this.uiRoot.innerHTML = `
        <div class="title-screen">
          <div class="title-top">
            <div class="badge">● PLAYLAB: NEXUS</div>
            <button class="btn btn-sm" id="btn-title-mute">${p.settings.muted ? '🔇 Muted' : '🔊 Sound'}</button>
          </div>
          <div class="title-center">
            <div class="brand-eyebrow">Vice-Coast 3D Game Universe</div>
            <h1 class="brand-title">PLAYLAB: <span>NEXUS</span></h1>
            <p class="brand-sub">Drive Drift City, survive Zombie Outbreak, or step into 4 sunlit arcade worlds.</p>
            <div class="btn-row">
              <button class="btn btn-primary" id="btn-title-openworld">Play Drift City</button>
              <button class="btn btn-gold" id="btn-title-zombies">Zombie Outbreak</button>
              <button class="btn" id="btn-play">Explore Hub</button>
            </div>
          </div>
          <div class="title-world-strip" aria-label="Featured Worlds">
            ${stripHtml}
          </div>
          <div class="title-footer">
            <span>WASD Move / Drive • Space Jump / Drift • Shift Nitro / Dash • E Interact • Esc Pause</span>
            <span>Local Save • Instant WebGL</span>
          </div>
        </div>
        <div class="toast-stack"></div>
      `;
      this.uiRoot.querySelector('#btn-play')?.addEventListener('click', () => {
        this.audio.unlock();
        if (!p.introSeen) {
          this.state = 'INTRO';
          this.renderUi();
        } else {
          this.enterHub();
        }
      });
      this.uiRoot.querySelector('#btn-title-openworld')?.addEventListener('click', () => {
        this.audio.unlock();
        this.launchTrial('driftcity');
      });
      this.uiRoot.querySelector('#btn-title-zombies')?.addEventListener('click', () => {
        this.audio.unlock();
        this.launchTrial('zombies');
      });
      this.uiRoot.querySelectorAll('[data-title-world]').forEach((el) => {
        el.addEventListener('click', () => {
          this.audio.unlock();
          const id = el.getAttribute('data-title-world') as TrialId | null;
          if (id) {
            this.state = 'HUB';
            this.hub.setActive(true, true);
            this.openBriefing(id);
          }
        });
      });
      this.uiRoot.querySelector('#btn-title-mute')?.addEventListener('click', () => {
        this.audio.unlock();
        this.profileService.updateSettings({ muted: !p.settings.muted });
        this.audio.updateSettings(this.profileService.get().settings);
        this.renderUi();
      });
      return;
    }

    if (this.state === 'INTRO') {
      this.uiRoot.innerHTML = `
        <div class="modal-backdrop">
          <div class="modal-card narrow">
            <div class="badge" style="margin-bottom:12px">Mission Briefing</div>
            <h2 class="modal-title" style="margin-bottom:10px">Restore the Nexus Core</h2>
            <p style="font-size:14px;line-height:1.6;color:#cbd5e1;margin-bottom:16px">
              A dimensional disturbance scattered the Nexus Core's three energy fragments across three portals:
            </p>
            <ul class="list-clean" style="margin-bottom:20px">
              <li><strong style="color:#22d3ee">Skybound Circuit</strong> — 3D platforming with cyan/violet phase bridges</li>
              <li><strong style="color:#a78bfa">Loopline</strong> — time-loop puzzle where your past echoes hold switches</li>
              <li><strong style="color:#fbbf24">Cube Stack</strong> — volumetric 4×4×7 3D block-clearing puzzle</li>
            </ul>
            <div class="btn-row" style="justify-content:flex-end">
              <button class="btn btn-primary" id="btn-intro-go">Enter The Nexus</button>
            </div>
          </div>
        </div>
        <div class="toast-stack"></div>
      `;
      this.uiRoot.querySelector('#btn-intro-go')?.addEventListener('click', () => {
        this.profileService.markIntroSeen();
        this.enterHub();
      });
      return;
    }

    if (this.state === 'HUB') {
      const nextObjective = p.nexusRestored
        ? 'Nexus Core restored! Replay any trial to earn Gold medals & achievements.'
        : fragCount >= 3
        ? 'All 3 fragments recovered! Walk to the central Nexus Core and press E.'
        : `Recover ${3 - fragCount} more Core Fragment${3 - fragCount === 1 ? '' : 's'}. Enter a glowing portal (E).`;

      this.uiRoot.innerHTML = `
        <div class="hud-top">
          <div class="glass-pill hub-stats">
            <div class="stat-chip">
              <span class="stat-label">${this.esc(p.displayName)}</span>
              <span class="stat-val">Lv.${p.playerLevel}</span>
            </div>
            <div class="stat-chip">
              <span class="stat-label">Fragments</span>
              <div class="frag-dots" title="${fragCount}/3 Core Fragments">
                <span class="frag-dot ${p.fragments.skybound ? 'active-sky' : ''}"></span>
                <span class="frag-dot ${p.fragments.loopline ? 'active-echo' : ''}"></span>
                <span class="frag-dot ${p.fragments.cubestack ? 'active-cube' : ''}"></span>
              </div>
            </div>
            <div class="stat-chip">
              <span class="stat-label">Tokens</span>
              <span class="stat-val" style="color:var(--gold)">${p.labTokens}</span>
            </div>
          </div>
          <div class="hud-actions interactive">
            ${fragCount >= 3 && !p.nexusRestored ? `<button class="btn btn-gold btn-sm" id="btn-hud-restore">★ Restore Core</button>` : ''}
            <button class="btn btn-primary btn-sm" id="btn-hud-openworld">Open World</button>
            <button class="btn btn-sm" id="btn-hud-library">Worlds</button>
            <button class="btn btn-sm" id="btn-hud-avatar">Avatar</button>
            <button class="btn btn-sm" id="btn-hud-profile">Trophies</button>
            <button class="btn btn-sm" id="btn-hud-settings">Settings</button>
          </div>
        </div>

        <div class="objective-banner">
          <div class="objective-title">Objective</div>
          <div class="objective-text">${this.esc(nextObjective)}</div>
        </div>

        <div id="interact-slot"></div>

        <div class="controls-strip">WASD Move • Drag Mouse Look • Space Jump • E Interact</div>

        ${this.activePanel !== 'none' ? this.renderHubPanelHtml() : ''}
        <div class="toast-stack"></div>
      `;

      this.uiRoot.querySelector('#btn-hud-openworld')?.addEventListener('click', () => this.launchTrial('driftcity'));
      this.uiRoot.querySelector('#btn-hud-library')?.addEventListener('click', () => this.openHubPanel('library'));
      this.uiRoot.querySelector('#btn-hud-avatar')?.addEventListener('click', () => this.openHubPanel('avatar'));
      this.uiRoot.querySelector('#btn-hud-profile')?.addEventListener('click', () => this.openHubPanel('profile'));
      this.uiRoot.querySelector('#btn-hud-settings')?.addEventListener('click', () => this.openHubPanel('settings'));
      this.uiRoot.querySelector('#btn-hud-restore')?.addEventListener('click', () => this.triggerFinale());
      this.bindHubPanelEvents();
      this.renderToasts();
      return;
    }

    if (this.state === 'BRIEFING' && this.pendingTrialId) {
      const m = TRIAL_MANIFESTS[this.pendingTrialId];
      const rec = p.trialRecords[m.id] ?? EMPTY_TRIAL_RECORD;
      this.uiRoot.innerHTML = `
        <div class="modal-backdrop">
          <div class="modal-card briefing-modal">
            <div class="briefing-hero">
              <img src="${this.esc(m.coverImage)}" alt="${this.esc(m.title)}" />
              <div class="briefing-hero-overlay">
                <div style="display:flex;justify-content:space-between;align-items:flex-end;gap:12px;width:100%">
                  <div>
                    <div class="trial-card-genre" style="color:#fff;opacity:0.92;margin-bottom:4px">${this.esc(m.genre)} • ${m.difficulty}</div>
                    <h2 class="modal-title" style="color:#fff;font-size:30px;text-shadow:0 2px 12px rgba(0,0,0,0.45)">${this.esc(m.title)}</h2>
                  </div>
                  <span class="medal-badge medal-${rec.bestMedal}">${rec.bestMedal === 'none' ? 'Unranked' : rec.bestMedal}</span>
                </div>
              </div>
            </div>
            <div style="padding:18px 22px 22px">
              <p style="font-size:14px;line-height:1.55;margin-bottom:12px">${this.esc(m.objective)}</p>
              <div style="font-size:12px;color:var(--gold);font-weight:600;margin-bottom:12px">★ ${this.esc(m.optionalGoal)}</div>
              <div class="divider"></div>
              <div class="stat-label" style="margin-bottom:6px">Controls</div>
              <ul class="list-clean" style="margin-bottom:14px">
                ${m.controlsSummary.map((c) => `<li>${this.esc(c)}</li>`).join('')}
              </ul>
              <div style="font-size:11px;color:var(--muted);margin-bottom:18px">${this.esc(m.medalCriteria)}</div>
              <div class="btn-row" style="justify-content:flex-end">
                <button class="btn" id="btn-brief-back">Back to Hub</button>
                <button class="btn btn-primary" id="btn-brief-start">Start ${m.id === 'driftcity' ? 'Driving' : m.id === 'zombies' ? 'Outbreak' : 'Trial'}</button>
              </div>
            </div>
          </div>
        </div>
        <div class="toast-stack"></div>
      `;
      this.uiRoot.querySelector('#btn-brief-back')?.addEventListener('click', () => {
        this.state = 'HUB';
        this.hub.setActive(true, false);
        this.renderUi();
      });
      this.uiRoot.querySelector('#btn-brief-start')?.addEventListener('click', () => {
        if (this.pendingTrialId) this.launchTrial(this.pendingTrialId);
      });
      return;
    }

    if (this.state === 'TRIAL_PLAYING' && this.activeModule) {
      this.uiRoot.innerHTML = `
        <div class="hud-top">
          <div class="glass-pill hub-stats" id="trial-hud-metrics"></div>
          <div class="hud-actions interactive">
            <div id="trial-hud-phase"></div>
            <button class="btn btn-sm" id="btn-trial-restart">Restart</button>
            <button class="btn btn-sm" id="btn-trial-pause">Pause</button>
          </div>
        </div>
        <div class="objective-banner">
          <div class="objective-title" id="trial-hud-room">${this.esc(this.activeHud?.roomLabel ?? this.activeHud?.title ?? '')}</div>
          <div class="objective-text" id="trial-hud-obj">${this.esc(this.activeHud?.objective ?? '')}</div>
          <div id="trial-hud-hint-box"></div>
        </div>
        <div class="controls-strip">${this.esc(this.activeHud?.statusHint ?? '')}</div>
        ${this.renderTouchControlsHtml()}
        <div class="toast-stack"></div>
      `;
      this.uiRoot.querySelector('#btn-trial-pause')?.addEventListener('click', () => this.pauseTrial());
      this.uiRoot.querySelector('#btn-trial-restart')?.addEventListener('click', () => this.restartTrial());
      this.uiRoot.querySelectorAll('[data-touch-action]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const act = btn.getAttribute('data-touch-action');
          if (act) this.activeModule?.triggerAction?.(act);
        });
      });
      this.updateTrialHudDom();
      this.renderToasts();
      return;
    }

    if (this.state === 'PAUSED') {
      this.uiRoot.innerHTML = `
        <div class="modal-backdrop">
          <div class="modal-card narrow">
            <h2 class="modal-title" style="margin-bottom:14px">Paused</h2>
            <div class="btn-row" style="flex-direction:column;align-items:stretch">
              <button class="btn btn-primary" id="btn-pause-resume">Resume</button>
              <button class="btn" id="btn-pause-restart">Restart Trial</button>
              <button class="btn" id="btn-pause-mute">${p.settings.muted ? '🔇 Unmute Audio' : '🔊 Mute Audio'}</button>
              <button class="btn btn-danger" id="btn-pause-hub">Return to Nexus Hub</button>
            </div>
          </div>
        </div>
      `;
      this.uiRoot.querySelector('#btn-pause-resume')?.addEventListener('click', () => this.resumeTrial());
      this.uiRoot.querySelector('#btn-pause-restart')?.addEventListener('click', () => this.restartTrial());
      this.uiRoot.querySelector('#btn-pause-mute')?.addEventListener('click', () => {
        this.profileService.updateSettings({ muted: !p.settings.muted });
        this.audio.updateSettings(this.profileService.get().settings);
        this.renderUi();
      });
      this.uiRoot.querySelector('#btn-pause-hub')?.addEventListener('click', () => this.enterHub());
      return;
    }

    if (this.state === 'RESULTS' && this.lastResult && this.lastReward) {
      const r = this.lastResult;
      const rw = this.lastReward;
      const m = TRIAL_MANIFESTS[r.gameId];
      this.uiRoot.innerHTML = `
        <div class="modal-backdrop">
          <div class="modal-card narrow">
            <div class="modal-header">
              <div>
                <div class="trial-card-genre" style="color:${m.accent}">${this.esc(m.title)}</div>
                <h2 class="modal-title">${r.completed ? 'Trial Complete!' : 'Round Ended'}</h2>
              </div>
              <span class="medal-badge medal-${r.medal}">${r.medal === 'none' ? 'No Medal' : r.medal}</span>
            </div>
            <p style="font-size:13px;color:#cbd5e1;margin-bottom:14px">${this.esc(r.summaryNote ?? '')}</p>
            <div class="card-grid" style="grid-template-columns:repeat(3,1fr);margin-bottom:14px">
              <div class="trial-card"><span class="stat-label">Score</span><strong style="font-size:20px">${r.score}</strong></div>
              <div class="trial-card"><span class="stat-label">XP Earned</span><strong style="font-size:20px;color:var(--cyan)">+${rw.xpEarned}</strong></div>
              <div class="trial-card"><span class="stat-label">Tokens</span><strong style="font-size:20px;color:var(--gold)">+${rw.tokensEarned}</strong></div>
            </div>
            ${rw.fragmentGranted ? `<div class="toast success" style="margin-bottom:10px">💎 Recovered ${this.esc(rw.fragmentName ?? 'Core Fragment')}!</div>` : ''}
            ${rw.leveledUp ? `<div class="toast" style="margin-bottom:10px">⬆ Level Up! You are now Lv.${this.profileService.get().playerLevel}</div>` : ''}
            ${rw.unlockedAchievements.map((a) => `<div class="toast success" style="margin-bottom:6px">${a.icon} Unlocked: ${this.esc(a.title)}</div>`).join('')}
            ${r.optionalObjectives.length > 0 ? `<div style="font-size:12px;color:#cbd5e1;margin:10px 0">Objectives: ${r.optionalObjectives.map((o) => `✓ ${this.esc(o)}`).join(' • ')}</div>` : ''}
            <div class="btn-row" style="justify-content:flex-end;margin-top:18px">
              <button class="btn" id="btn-res-replay">Replay Trial</button>
              <button class="btn btn-primary" id="btn-res-hub">Return to Hub</button>
            </div>
          </div>
        </div>
      `;
      this.uiRoot.querySelector('#btn-res-replay')?.addEventListener('click', () => this.launchTrial(r.gameId));
      this.uiRoot.querySelector('#btn-res-hub')?.addEventListener('click', () => this.enterHub());
      return;
    }

    if (this.state === 'FINALE') {
      const goldCount = (['skybound', 'loopline', 'cubestack'] as TrialId[]).filter(
        (id) => p.trialRecords[id].bestMedal === 'gold'
      ).length;
      this.uiRoot.innerHTML = `
        <div class="modal-backdrop">
          <div class="modal-card narrow" style="text-align:center">
            <div class="badge" style="margin-bottom:12px;border-color:var(--gold);color:var(--gold)">★ Mission Complete</div>
            <h2 class="modal-title" style="font-size:32px;margin-bottom:10px">Nexus Core Restored!</h2>
            <p style="font-size:14px;color:#cbd5e1;line-height:1.6;margin-bottom:20px">
              All three dimensional fragments are synchronized. The Nexus burns golden again, and every trial remains open for medal mastery.
            </p>
            <div class="card-grid" style="grid-template-columns:repeat(3,1fr);margin-bottom:20px">
              <div class="trial-card"><span class="stat-label">Level</span><strong style="font-size:22px">${p.playerLevel}</strong></div>
              <div class="trial-card"><span class="stat-label">Gold Medals</span><strong style="font-size:22px;color:var(--gold)">${goldCount}/3</strong></div>
              <div class="trial-card"><span class="stat-label">Trophies</span><strong style="font-size:22px;color:var(--cyan)">${p.achievements.length}/${ACHIEVEMENTS.length}</strong></div>
            </div>
            <div class="btn-row" style="justify-content:center">
              <button class="btn btn-gold" id="btn-finale-hub">Explore Restored Hub</button>
            </div>
          </div>
        </div>
      `;
      this.uiRoot.querySelector('#btn-finale-hub')?.addEventListener('click', () => this.enterHub());
    }
  }

  private renderTouchControlsHtml(): string {
    const kind = this.activeHud?.touchControls;
    if (kind === 'loopline') {
      return `
        <div class="touch-bar">
          <button class="btn btn-sm" data-touch-action="wait">Wait</button>
          <button class="btn btn-primary btn-sm" data-touch-action="loop">Spawn Echo (E)</button>
          <button class="btn btn-sm" data-touch-action="hint">Hint</button>
          <button class="btn btn-sm" data-touch-action="undo">Reset</button>
        </div>
      `;
    }
    if (kind === 'cubestack') {
      return `
        <div class="touch-bar">
          <button class="btn btn-sm" data-touch-action="rotY">Rot Y</button>
          <button class="btn btn-sm" data-touch-action="rotX">Rot X</button>
          <button class="btn btn-sm" data-touch-action="rotZ">Rot Z</button>
          <button class="btn btn-primary btn-sm" data-touch-action="drop">Drop</button>
        </div>
      `;
    }
    if (kind === 'skybound') {
      return `
        <div class="touch-bar">
          <button class="btn btn-sm" data-touch-action="phase">Phase (E)</button>
          <button class="btn btn-sm" data-touch-action="dash">Dash</button>
          <button class="btn btn-primary btn-sm" data-touch-action="jump">Jump</button>
        </div>
      `;
    }
    if (kind === 'bounce') {
      return `
        <div class="touch-bar">
          <button class="btn btn-sm" data-touch-action="left">Left</button>
          <button class="btn btn-primary btn-sm" data-touch-action="launch">Launch</button>
          <button class="btn btn-sm" data-touch-action="right">Right</button>
        </div>
      `;
    }
    if (kind === 'driftcity') {
      return `
        <div class="touch-bar">
          <div class="touch-group" aria-label="Vehicles">
            <span class="touch-group-label">Car</span>
            <button class="btn btn-sm" data-touch-action="vehicle:gtr">GTR</button>
            <button class="btn btn-sm" data-touch-action="vehicle:hyper">Hyper</button>
            <button class="btn btn-sm" data-touch-action="vehicle:suv">SUV</button>
            <button class="btn btn-sm" data-touch-action="vehicle:muscle">Muscle</button>
          </div>
          <div class="touch-group" aria-label="Missions">
            <span class="touch-group-label">Mission</span>
            <button class="btn btn-sm" data-touch-action="mission:1">Delivery</button>
            <button class="btn btn-sm" data-touch-action="mission:2">Stunts</button>
            <button class="btn btn-sm" data-touch-action="mission:3">Drift</button>
            <button class="btn btn-sm" data-touch-action="mission:4">Blitz</button>
          </div>
          <div class="touch-group" aria-label="Actions">
            <button class="btn btn-gold btn-sm" data-touch-action="nitro">Nitro</button>
            <button class="btn btn-primary btn-sm" data-touch-action="drift">Drift</button>
            <button class="btn btn-sm" data-touch-action="reset">Reset</button>
          </div>
        </div>
      `;
    }
    if (kind === 'zombies') {
      return `
        <div class="touch-bar">
          <button class="btn btn-primary btn-sm" data-touch-action="fire">Fire</button>
          <button class="btn btn-gold btn-sm" data-touch-action="dash">Dash</button>
        </div>
      `;
    }
    return '';
  }

  private renderHubPanelHtml(): string {
    const p = this.profileService.get();

    if (this.activePanel === 'library') {
      const q = this.librarySearch.trim().toLowerCase();
      const playable = ALL_PLAYABLE_IDS.map((id) => ({
        manifest: TRIAL_MANIFESTS[id],
        rec: p.trialRecords[id] ?? EMPTY_TRIAL_RECORD,
        isCore: CORE_TRIAL_IDS.includes(id),
      }));
      const filteredPlayable = playable.filter(({ manifest, rec }) => {
        if (this.libraryTab === 'completed' && !rec.completed) return false;
        if (this.libraryTab === 'locked') return false;
        if (this.libraryTab === 'recent' && !p.recentGames.includes(manifest.id)) return false;
        if (q && !manifest.title.toLowerCase().includes(q) && !manifest.genre.toLowerCase().includes(q)) return false;
        return true;
      });
      const showFuture = this.libraryTab === 'all' || this.libraryTab === 'locked';
      const filteredFuture = showFuture
        ? FUTURE_EXPERIENCES.filter(
            (f) => !q || f.title.toLowerCase().includes(q) || f.genre.toLowerCase().includes(q)
          )
        : [];

      return `
        <div class="modal-backdrop">
          <div class="modal-card">
            <div class="modal-header">
              <h2 class="modal-title">Challenge Board</h2>
              <button class="btn btn-sm" id="btn-panel-close">Close</button>
            </div>
            <div class="tabs">
              ${(['all', 'featured', 'completed', 'recent', 'locked'] as const)
                .map(
                  (t) =>
                    `<button class="tab-btn ${this.libraryTab === t ? 'active' : ''}" data-lib-tab="${t}">${
                      t === 'all' ? 'All Trials' : t.charAt(0).toUpperCase() + t.slice(1)
                    }</button>`
                )
                .join('')}
            </div>
            <input class="search-input" id="lib-search" placeholder="Search by title or genre..." value="${this.esc(this.librarySearch)}" />
            <div class="card-grid">
              ${filteredPlayable
                .map(
                  ({ manifest, rec, isCore }) => `
                  <div class="trial-card" style="border-top:3px solid ${manifest.accent};overflow:hidden">
                    <div class="world-card-cover">
                      <img src="${this.esc(manifest.coverImage)}" alt="${this.esc(manifest.title)}" />
                      ${manifest.id === 'driftcity' ? `<span class="badge" style="position:absolute;top:8px;right:8px;padding:2px 8px;font-size:10px;border-color:var(--gold);color:var(--gold);background:rgba(15,23,42,0.72)">MAIN GAME</span>` : ''}
                      ${manifest.id === 'zombies' ? `<span class="badge" style="position:absolute;top:8px;right:8px;padding:2px 8px;font-size:10px;border-color:#10b981;color:#10b981;background:rgba(15,23,42,0.72)">NEW</span>` : ''}
                    </div>
                    <div class="trial-card-genre" style="color:${manifest.accent}">
                      <span>${manifest.id === 'driftcity' ? 'Open World' : manifest.id === 'zombies' ? 'Arcade Shooter' : isCore ? 'Core Story Trial' : 'Bonus Arcade Trial'} • ${this.esc(manifest.genre)} • ${manifest.difficulty}</span>
                    </div>
                    <div class="trial-card-title">${this.esc(manifest.title)}</div>
                    <div class="trial-card-desc">${this.esc(manifest.shortDescription)}</div>
                    <div class="trial-card-meta">
                      <span>${rec.completed ? `Best: ${rec.bestScore}` : 'Not cleared yet'}</span>
                      <span style="text-transform:uppercase;color:${rec.bestMedal === 'gold' ? 'var(--gold)' : 'inherit'}">${rec.bestMedal === 'none' ? '' : rec.bestMedal}</span>
                    </div>
                    <button class="btn btn-primary btn-sm" data-launch-trial="${manifest.id}">${rec.completed ? 'Replay' : manifest.id === 'driftcity' ? 'Play Drift City' : manifest.id === 'zombies' ? 'Play Outbreak' : 'Play Trial'}</button>
                  </div>`
                )
                .join('')}
              ${filteredFuture
                .map(
                  (f) => `
                  <div class="trial-card locked">
                    <div class="trial-card-genre">Expansion Roadmap • Locked</div>
                    <div class="trial-card-title">${this.esc(f.title)}</div>
                    <div class="trial-card-desc">${this.esc(f.summary)}</div>
                    <button class="btn btn-sm" disabled>Future Expansion</button>
                  </div>`
                )
                .join('')}
            </div>
            ${filteredPlayable.length === 0 && filteredFuture.length === 0 ? `<div style="text-align:center;color:var(--muted);padding:28px">No trials match your search.</div>` : ''}
          </div>
        </div>
      `;
    }

    if (this.activePanel === 'avatar') {
      return `
        <div class="modal-backdrop">
          <div class="modal-card narrow">
            <div class="modal-header">
              <h2 class="modal-title">Avatar Station</h2>
              <button class="btn btn-sm" id="btn-panel-close">Close</button>
            </div>
            <div class="stat-label">Display Name (local only)</div>
            <input class="search-input" id="avatar-name" maxlength="20" value="${this.esc(p.displayName)}" style="margin-top:6px" />
            <div class="stat-label">Suit Color</div>
            <div class="swatch-row">
              ${AVATAR_COLORS.map(
                (c) =>
                  `<button class="swatch ${p.cosmetics.color === c.hex ? 'selected' : ''}" style="background:${c.hex}" title="${c.label}" data-color="${c.hex}"></button>`
              ).join('')}
            </div>
            <div class="stat-label" style="margin-bottom:8px">Accessories • ${p.labTokens} Lab Tokens</div>
            <div class="btn-row">
              ${AVATAR_ACCESSORIES.map((a) => {
                const unlocked = p.cosmetics.unlockedAccessories.includes(a.id);
                const active = p.cosmetics.accessory === a.id;
                return `<button class="btn btn-sm ${active ? 'btn-primary' : ''}" data-acc="${a.id}">
                  ${this.esc(a.label)} ${unlocked ? (active ? '✓' : '') : `(${a.cost} ◈)`}
                </button>`;
              }).join('')}
            </div>
          </div>
        </div>
      `;
    }

    if (this.activePanel === 'profile') {
      return `
        <div class="modal-backdrop">
          <div class="modal-card">
            <div class="modal-header">
              <div>
                <h2 class="modal-title">Trophy Gallery & Profile</h2>
                <div style="font-size:12px;color:var(--muted)">${this.esc(p.displayName)} • Lv.${p.playerLevel} • ${p.xp}/${this.profileService.getXpForNextLevel()} XP • ${p.labTokens} Tokens</div>
              </div>
              <button class="btn btn-sm" id="btn-panel-close">Close</button>
            </div>
            <div class="card-grid" style="grid-template-columns:repeat(auto-fit,minmax(200px,1fr));margin-bottom:14px">
              ${ALL_PLAYABLE_IDS
                .map((id) => {
                  const m = TRIAL_MANIFESTS[id];
                  const rec = p.trialRecords[id] ?? EMPTY_TRIAL_RECORD;
                  const isCore = CORE_TRIAL_IDS.includes(id);
                  const statusText = isCore
                    ? rec.completed
                      ? 'Core Fragment Recovered ✓'
                      : 'Core Fragment Missing'
                    : rec.completed
                    ? 'Bonus Mode Cleared ✓'
                    : id === 'driftcity'
                    ? 'Open World Mode'
                    : id === 'zombies'
                    ? 'Arcade Shooter Mode'
                    : 'Bonus Physics Mode';
                  return `<div class="trial-card">
                    <div class="trial-card-genre" style="color:${m.accent}">${isCore ? 'Core' : id === 'driftcity' ? 'Open World' : id === 'zombies' ? 'Shooter' : 'Bonus'} • ${this.esc(m.title)}</div>
                    <div style="display:flex;justify-content:space-between;align-items:center">
                      <strong>${rec.bestScore} pts</strong>
                      <span class="medal-badge medal-${rec.bestMedal}">${rec.bestMedal}</span>
                    </div>
                    <div style="font-size:11px;color:var(--muted)">${statusText}</div>
                  </div>`;
                })
                .join('')}
            </div>
            <div class="stat-label">Achievements (${p.achievements.length}/${ACHIEVEMENTS.length})</div>
            <div class="ach-grid">
              ${ACHIEVEMENTS.map((a) => {
                const ok = p.achievements.includes(a.id);
                return `<div class="ach-card ${ok ? 'unlocked' : 'locked'}">
                  <span style="font-size:20px">${a.icon}</span>
                  <div>
                    <div style="font-size:12px;font-weight:700">${this.esc(a.title)}</div>
                    <div style="font-size:11px;color:var(--muted)">${this.esc(a.description)}</div>
                  </div>
                </div>`;
              }).join('')}
            </div>
          </div>
        </div>
      `;
    }

    if (this.activePanel === 'settings') {
      const s = p.settings;
      return `
        <div class="modal-backdrop">
          <div class="modal-card narrow">
            <div class="modal-header">
              <h2 class="modal-title">Settings</h2>
              <button class="btn btn-sm" id="btn-panel-close">Close</button>
            </div>
            <div class="setting-row">
              <span>Mute Audio</span>
              <button class="btn btn-sm" id="set-mute">${s.muted ? 'Muted' : 'Active'}</button>
            </div>
            <div class="setting-row">
              <span>Master Volume</span>
              <input type="range" min="0" max="1" step="0.05" value="${s.masterVolume}" id="set-master" />
            </div>
            <div class="setting-row">
              <span>Graphics Quality</span>
              <select id="set-quality" class="search-input" style="width:auto;margin:0;padding:6px 10px">
                <option value="low" ${s.graphicsQuality === 'low' ? 'selected' : ''}>Low</option>
                <option value="medium" ${s.graphicsQuality === 'medium' ? 'selected' : ''}>Medium</option>
                <option value="high" ${s.graphicsQuality === 'high' ? 'selected' : ''}>High</option>
              </select>
            </div>
            <div class="setting-row">
              <span>Reduced Motion</span>
              <button class="btn btn-sm" id="set-motion">${s.reducedMotion ? 'On' : 'Off'}</button>
            </div>
            <div class="setting-row">
              <span>Invert Camera Y</span>
              <button class="btn btn-sm" id="set-invert">${s.invertY ? 'On' : 'Off'}</button>
            </div>
            <div class="divider"></div>
            <div style="display:flex;justify-content:space-between;align-items:center;gap:12px">
              <span style="font-size:12px;color:var(--muted)">Progress is saved locally in this browser.</span>
              ${
                this.confirmReset
                  ? `<button class="btn btn-danger btn-sm" id="set-reset-confirm">Confirm Wipe</button>`
                  : `<button class="btn btn-danger btn-sm" id="set-reset">Reset Progress</button>`
              }
            </div>
          </div>
        </div>
      `;
    }

    if (this.activePanel === 'future' && this.futureDetail) {
      return `
        <div class="modal-backdrop">
          <div class="modal-card narrow">
            <div class="modal-header">
              <div>
                <div class="trial-card-genre">${this.esc(this.futureDetail.genre)} • Roadmap</div>
                <h2 class="modal-title">${this.esc(this.futureDetail.title)}</h2>
              </div>
              <button class="btn btn-sm" id="btn-panel-close">Close</button>
            </div>
            <p style="font-size:14px;color:#cbd5e1;line-height:1.6;margin-bottom:16px">${this.esc(this.futureDetail.subtitle)}</p>
            <div class="toast">Expansion candidate planned after the 3 launch trials.</div>
          </div>
        </div>
      `;
    }

    return '';
  }

  private bindHubPanelEvents(): void {
    this.uiRoot.querySelector('#btn-panel-close')?.addEventListener('click', () => this.openHubPanel('none'));

    this.uiRoot.querySelectorAll('[data-lib-tab]').forEach((el) => {
      el.addEventListener('click', () => {
        this.libraryTab = el.getAttribute('data-lib-tab') as typeof this.libraryTab;
        this.renderUi();
      });
    });

    const search = this.uiRoot.querySelector('#lib-search') as HTMLInputElement | null;
    search?.addEventListener('input', () => {
      this.librarySearch = search.value;
      const pos = search.selectionStart ?? search.value.length;
      this.renderUi();
      const refocused = this.uiRoot.querySelector('#lib-search') as HTMLInputElement | null;
      refocused?.focus();
      refocused?.setSelectionRange(pos, pos);
    });

    this.uiRoot.querySelectorAll('[data-launch-trial]').forEach((el) => {
      el.addEventListener('click', () => {
        const id = el.getAttribute('data-launch-trial') as TrialId | null;
        if (id) this.openBriefing(id);
      });
    });

    const nameInput = this.uiRoot.querySelector('#avatar-name') as HTMLInputElement | null;
    nameInput?.addEventListener('change', () => {
      this.profileService.setDisplayName(nameInput.value);
      this.notify('Display name updated.', 'success');
    });

    this.uiRoot.querySelectorAll('[data-color]').forEach((el) => {
      el.addEventListener('click', () => {
        const hex = el.getAttribute('data-color');
        if (hex) {
          this.profileService.setColor(hex);
          this.hub.syncVisualsFromProfile();
          this.audio.playClick();
          this.renderUi();
        }
      });
    });

    this.uiRoot.querySelectorAll('[data-acc]').forEach((el) => {
      el.addEventListener('click', () => {
        const acc = el.getAttribute('data-acc') as Parameters<ProfileService['selectOrUnlockAccessory']>[0] | null;
        if (!acc) return;
        const res = this.profileService.selectOrUnlockAccessory(acc);
        if (res.ok) {
          this.hub.syncVisualsFromProfile();
          this.audio.playPickup();
          this.renderUi();
        } else {
          this.audio.playInvalid();
          this.notify(res.reason ?? 'Locked', 'warn');
        }
      });
    });

    this.uiRoot.querySelector('#set-mute')?.addEventListener('click', () => {
      const cur = this.profileService.get().settings.muted;
      this.profileService.updateSettings({ muted: !cur });
      this.audio.updateSettings(this.profileService.get().settings);
      this.renderUi();
    });

    const master = this.uiRoot.querySelector('#set-master') as HTMLInputElement | null;
    master?.addEventListener('input', () => {
      this.profileService.updateSettings({ masterVolume: parseFloat(master.value) });
      this.audio.updateSettings(this.profileService.get().settings);
    });

    const quality = this.uiRoot.querySelector('#set-quality') as HTMLSelectElement | null;
    quality?.addEventListener('change', () => {
      const q = quality.value as GraphicsQuality;
      this.profileService.updateSettings({ graphicsQuality: q });
      this.applyGraphicsQuality(q);
    });

    this.uiRoot.querySelector('#set-motion')?.addEventListener('click', () => {
      const cur = this.profileService.get().settings.reducedMotion;
      this.profileService.updateSettings({ reducedMotion: !cur });
      this.renderUi();
    });

    this.uiRoot.querySelector('#set-invert')?.addEventListener('click', () => {
      const cur = this.profileService.get().settings.invertY;
      this.profileService.updateSettings({ invertY: !cur });
      this.renderUi();
    });

    this.uiRoot.querySelector('#set-reset')?.addEventListener('click', () => {
      this.confirmReset = true;
      this.renderUi();
    });

    this.uiRoot.querySelector('#set-reset-confirm')?.addEventListener('click', () => {
      this.profileService.resetProgress();
      this.confirmReset = false;
      this.hub.resetToSpawn();
      this.notify('Progress reset to fresh profile.', 'info');
      this.renderUi();
    });
  }

  public dispose(): void {
    cancelAnimationFrame(this.rafId);
    window.removeEventListener('resize', this.onResize);
    window.removeEventListener('keydown', this.onGlobalKey);
    document.removeEventListener('visibilitychange', this.onVisibility);
    this.disposeActiveModule();
    this.hub.dispose();
  }
}

new PlaylabApp();
