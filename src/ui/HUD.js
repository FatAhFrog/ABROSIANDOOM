import { saveMetaProgress } from '../data/storage.js';

export function updateAltarUI(game) {
                document.getElementById('menu-points-badge').textContent = game.meta.points;
                document.getElementById('altar-points').textContent = game.meta.points;
                document.getElementById('upg-spawn-lv').textContent = game.meta.spawnLevel;
                document.getElementById('cost-spawn').textContent = 2 + game.meta.spawnLevel * 2;
                document.getElementById('upg-diff-lv').textContent = game.meta.difficultyLevel;
                document.getElementById('cost-diff').textContent = 2 + game.meta.difficultyLevel * 2;
                document.getElementById('upg-qual-lv').textContent = game.meta.qualityLevel;
                document.getElementById('cost-qual').textContent = 2 + game.meta.qualityLevel * 2;
            
}

export function updateTargetIndicator(game) {
                const targetHud = document.getElementById('target-hud');
                const forward = new THREE.Vector3(0, 0, -1).applyQuaternion(game.camera.quaternion).normalize();
                let bestEnemy = null, bestDist = 24;
                for (const enemy of game.enemies) {
                    const center = enemy.mesh.position.clone().add(new THREE.Vector3(0, 1.4, 0));
                    const toEnemy = center.sub(game.player.pos);
                    const dist = toEnemy.length();
                    if (dist < bestDist && forward.angleTo(toEnemy.normalize()) < 0.14) {
                        bestDist = dist; bestEnemy = enemy;
                    }
                }
                if (bestEnemy) {
                    targetHud.classList.remove('hidden');
                    document.getElementById('target-name').textContent = bestEnemy.name;
                    document.getElementById('target-hp-bar').style.width = `${Math.max(0, (bestEnemy.hp / bestEnemy.maxHp) * 100)}%`;
                } else {
                    targetHud.classList.add('hidden');
                }
            
}

export function updateHUD(game) {
                const stats = game.getStats();
                const isBoss = (game.floor % 3 === 0);
                document.getElementById('hud-floor').textContent = isBoss ? `FLOOR ${game.floor} [BOSS]` : `FLOOR ${game.floor}`;
                document.getElementById('hud-kills').textContent = `Slain: ${game.kills}`;

                const hpCur = Math.max(0, Math.ceil(game.player.hp));
                const hpPct = Math.max(0, Math.min(1, hpCur / game.player.maxHp));
                document.getElementById('hud-hp-text').textContent = `${hpCur}/${game.player.maxHp}`;
                const hpRect = document.getElementById('hud-hp-clip-rect');
                if (hpRect) {
                    hpRect.setAttribute('y', (1 - hpPct) * 64);
                    hpRect.setAttribute('height', hpPct * 64);
                }

                const shieldPct = stats.maxShield > 0 ? Math.max(0, Math.min(1, game.player.shield / stats.maxShield)) : 0;
                const shieldRect = document.getElementById('hud-shield-clip-rect');
                if (shieldRect) {
                    shieldRect.setAttribute('y', (1 - shieldPct) * 64);
                    shieldRect.setAttribute('height', shieldPct * 64);
                }
            
}

export function showToast(game, message, colorClass = 'text-amber-300') {
                const container = document.getElementById('toast-container');
                const toast = document.createElement('div');
                toast.className = `px-4 py-1.5 rounded-xl bg-zinc-950/90 border border-zinc-700/90 text-xs sm:text-sm font-bold shadow-xl transition-opacity duration-300 ${colorClass}`;
                toast.textContent = message;
                container.appendChild(toast);
                setTimeout(() => { toast.style.opacity = '0'; setTimeout(() => toast.remove(), 320); }, 2400);
            
}

export function triggerGameOver(game) {
                game.isGameOver = true;
                game.isPlaying = false;
                if (document.pointerLockElement === game.canvas) document.exitPointerLock();
                document.getElementById('hud-layer').classList.add('hidden');
                document.getElementById('pause-overlay').classList.add('hidden');
                document.getElementById('inventory-modal').classList.add('hidden');

                const difficultyBonus = 1 + game.meta.difficultyLevel * 0.25;
                const pointsEarned = Math.max(1, Math.round(game.floor * 2 * difficultyBonus) + game.bonusPointsEarned);
                game.meta.points += pointsEarned;
                saveMetaProgress(game.meta);

                document.getElementById('go-floor').textContent = `${game.floor}`;
                document.getElementById('go-kills').textContent = `${game.kills}`;
                document.getElementById('go-chests').textContent = `${game.chestsOpened}`;
                document.getElementById('go-points').textContent = `+${pointsEarned}`;
                document.getElementById('gameover-screen').classList.remove('hidden');
            
}
