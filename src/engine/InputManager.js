import { sound } from './SoundEngine.js';

export function bindEvents(game) {
                window.addEventListener('resize', () => {
                    game.camera.aspect = window.innerWidth / window.innerHeight;
                    game.camera.updateProjectionMatrix();
                    game.renderer.setSize(window.innerWidth, window.innerHeight);
                });

                document.addEventListener('keydown', (e) => {
                    game.keys[e.code] = true;
                    if (!game.isPlaying || game.isGameOver) return;
                    if (e.code === 'KeyI' || e.code === 'Tab') { e.preventDefault(); game.toggleInventory(); }
                    else if (e.code === 'Escape' && game.isInventoryOpen) game.toggleInventory(false);
                    else if (e.code === 'KeyE' && !game.isInventoryOpen) game.handleInteract();
                    else if (e.code === 'Space' && !game.isInventoryOpen && game.player.grounded) {
                        game.player.vy = 8.4;
                        game.player.grounded = false;
                    }
                    else if (['Digit1', 'Digit2', 'Digit3'].includes(e.code) && !game.isInventoryOpen) {
                        game.quickSwapWeapon(parseInt(e.code.replace('Digit', ''), 10) - 1);
                    }
                });

                document.addEventListener('keyup', (e) => { game.keys[e.code] = false; });

                document.addEventListener('mousemove', (e) => {
                    if (document.pointerLockElement === game.canvas && !game.isInventoryOpen && !game.isGameOver) {
                        game.player.yaw -= e.movementX * 0.0022;
                        game.player.pitch = Math.max(-Math.PI / 2.2, Math.min(Math.PI / 2.2, game.player.pitch - e.movementY * 0.0022));
                    }
                });

                document.addEventListener('mousedown', (e) => {
                    if (e.button !== 0 || !game.isPlaying || game.isInventoryOpen || game.isGameOver) return;
                    if (document.pointerLockElement !== game.canvas) { game.lockPointer(); return; }
                    game.mouseDown = true;
                    game.tryAttack();
                });

                document.addEventListener('mouseup', (e) => { if (e.button === 0) game.mouseDown = false; });

                document.addEventListener('pointerlockchange', () => {
                    const locked = document.pointerLockElement === game.canvas;
                    const overlay = document.getElementById('pause-overlay');
                    if (game.isPlaying && !game.isInventoryOpen && !game.isGameOver) {
                        overlay.classList.toggle('hidden', locked);
                    } else {
                        overlay.classList.add('hidden');
                    }
                });

                document.getElementById('btn-start-game').addEventListener('click', () => game.startNewGame());
                document.getElementById('btn-restart-game').addEventListener('click', () => game.startNewGame());
                document.getElementById('btn-go-menu').addEventListener('click', () => {
                    document.getElementById('gameover-screen').classList.add('hidden');
                    document.getElementById('start-screen').classList.remove('hidden');
                    game.updateAltarUI();
                });
                document.getElementById('btn-resume').addEventListener('click', () => game.lockPointer());
                document.getElementById('btn-open-inv-pause').addEventListener('click', () => game.toggleInventory(true));
                document.getElementById('btn-inventory-hud').addEventListener('click', () => {
                    if (game.isPlaying && !game.isGameOver) game.toggleInventory();
                });
                document.getElementById('btn-close-inv').addEventListener('click', () => game.toggleInventory(false));
                document.getElementById('btn-mute').addEventListener('click', () => {
                    sound.init();
                    document.getElementById('btn-mute').textContent = sound.toggleMute() ? '🔇' : '🔊';
                });

                // Menu tabs
                document.getElementById('tab-play').addEventListener('click', () => {
                    document.getElementById('panel-play').classList.remove('hidden');
                    document.getElementById('panel-altar').classList.add('hidden');
                    document.getElementById('tab-play').className = 'px-4 py-1.5 rounded-xl bg-amber-600 text-zinc-950 font-bold text-xs uppercase tracking-wider transition';
                    document.getElementById('tab-altar').className = 'px-4 py-1.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-amber-300 border border-zinc-700 font-bold text-xs uppercase tracking-wider transition';
                });
                document.getElementById('tab-altar').addEventListener('click', () => {
                    document.getElementById('panel-play').classList.add('hidden');
                    document.getElementById('panel-altar').classList.remove('hidden');
                    document.getElementById('tab-altar').className = 'px-4 py-1.5 rounded-xl bg-amber-600 text-zinc-950 font-bold text-xs uppercase tracking-wider transition';
                    document.getElementById('tab-play').className = 'px-4 py-1.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-amber-300 border border-zinc-700 font-bold text-xs uppercase tracking-wider transition';
                    game.updateAltarUI();
                });

                document.getElementById('btn-upg-spawn').addEventListener('click', () => game.buyUpgrade('spawnLevel'));
                document.getElementById('btn-upg-diff').addEventListener('click', () => game.buyUpgrade('difficultyLevel'));
                document.getElementById('btn-upg-qual').addEventListener('click', () => game.buyUpgrade('qualityLevel'));
            
}

export function lockPointer(game) {
                if (game.canvas.requestPointerLock) game.canvas.requestPointerLock();
            
}
