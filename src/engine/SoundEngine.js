export class SoundEngine {
            constructor() {
                this.ctx = null;
                this.muted = false;
            }
            init() {
                if (!this.ctx) {
                    const AudioCtx = window.AudioContext || window.webkitAudioContext;
                    if (AudioCtx) this.ctx = new AudioCtx();
                }
                if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume();
            }
            toggleMute() {
                this.muted = !this.muted;
                return this.muted;
            }
            playTone(freqStart, freqEnd, duration, type = 'sine', volume = 0.2) {
                if (this.muted || !this.ctx) return;
                const now = this.ctx.currentTime;
                const osc = this.ctx.createOscillator();
                const gain = this.ctx.createGain();
                osc.type = type;
                osc.frequency.setValueAtTime(freqStart, now);
                osc.frequency.exponentialRampToValueAtTime(Math.max(15, freqEnd), now + duration);
                gain.gain.setValueAtTime(volume, now);
                gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
                osc.connect(gain);
                gain.connect(this.ctx.destination);
                osc.start(now);
                osc.stop(now + duration);
            }
            playNoise(duration, volume = 0.2, filterFreq = 800) {
                if (this.muted || !this.ctx) return;
                const now = this.ctx.currentTime;
                const bufferSize = Math.floor(this.ctx.sampleRate * duration);
                const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
                const data = buffer.getChannelData(0);
                for (let i = 0; i < bufferSize; i++) data[i] = Math.random() * 2 - 1;
                const noise = this.ctx.createBufferSource();
                noise.buffer = buffer;
                const filter = this.ctx.createBiquadFilter();
                filter.type = 'lowpass';
                filter.frequency.setValueAtTime(filterFreq, now);
                const gain = this.ctx.createGain();
                gain.gain.setValueAtTime(volume, now);
                gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
                noise.connect(filter);
                filter.connect(gain);
                gain.connect(this.ctx.destination);
                noise.start(now);
                noise.stop(now + duration);
            }
            playAttack(weaponType) {
                this.init();
                if (weaponType === 'melee') {
                    this.playNoise(0.14, 0.22, 1200);
                    this.playTone(190, 75, 0.14, 'triangle', 0.18);
                } else if (weaponType === 'pistol') {
                    this.playNoise(0.16, 0.28, 2200);
                    this.playTone(420, 90, 0.12, 'sawtooth', 0.22);
                } else if (weaponType === 'shotgun') {
                    this.playNoise(0.32, 0.4, 1500);
                    this.playTone(160, 42, 0.26, 'sawtooth', 0.3);
                } else {
                    this.playTone(760, 210, 0.22, 'sine', 0.24);
                    this.playTone(540, 180, 0.24, 'triangle', 0.18);
                }
            }
            playHit() { this.init(); this.playTone(260, 110, 0.09, 'square', 0.16); }
            playZombieDeath() {
                this.init();
                this.playTone(135, 36, 0.48, 'sawtooth', 0.25);
                this.playNoise(0.35, 0.18, 500);
            }
            playPlayerHurt() {
                this.init();
                this.playTone(150, 55, 0.25, 'sawtooth', 0.3);
                this.playNoise(0.2, 0.25, 650);
            }
            playChestOpen() {
                this.init();
                this.playTone(330, 440, 0.18, 'triangle', 0.22);
                setTimeout(() => this.playTone(440, 660, 0.28, 'triangle', 0.22), 110);
            }
            playPotion() { this.init(); this.playTone(380, 740, 0.3, 'sine', 0.2); }
            playEquip() { this.init(); this.playTone(240, 340, 0.12, 'triangle', 0.18); }
            playPortal() { this.init(); this.playTone(180, 540, 0.5, 'sine', 0.25); }
            playBossRoar() {
                this.init();
                this.playTone(85, 28, 0.95, 'sawtooth', 0.38);
                this.playTone(62, 24, 1.05, 'square', 0.28);
                this.playNoise(0.75, 0.3, 350);
            }
            playSTierFanfare() {
                this.init();
                [440, 554.37, 659.25, 880, 1108.73].forEach((freq, idx) => {
                    setTimeout(() => this.playTone(freq, freq * 1.02, 0.32, 'triangle', 0.24), idx * 90);
                });
            }
        }

export const sound = new SoundEngine();
