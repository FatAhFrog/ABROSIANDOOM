import { TILE_SIZE } from './constants.js';
import { loadMetaProgress, saveMetaProgress } from './data/storage.js';
import { cloneItem } from './data/items.js';
import { sound } from './engine/SoundEngine.js';
import { TextureGenerator } from './engine/TextureGenerator.js';
import { ItemModelFactory } from './engine/ItemModelFactory.js';
import { updateAltarUI as updateAltarUIForGame } from './ui/HUD.js';
import { updateTargetIndicator as updateTargetIndicatorForGame } from './ui/HUD.js';
import { updateHUD as updateHUDForGame } from './ui/HUD.js';
import { showToast as showToastForGame } from './ui/HUD.js';
import { triggerGameOver as triggerGameOverForGame } from './ui/HUD.js';
import { renderMinimap as renderMinimapForGame } from './ui/Minimap.js';
import { addItemToSatchel as addItemToSatchelForGame } from './ui/InventoryUI.js';
import { toggleInventory as toggleInventoryForGame } from './ui/InventoryUI.js';
import { quickSwapWeapon as quickSwapWeaponForGame } from './ui/InventoryUI.js';
import { useOrEquipInventoryItem as useOrEquipInventoryItemForGame } from './ui/InventoryUI.js';
import { unequipSlot as unequipSlotForGame } from './ui/InventoryUI.js';
import { discardInventoryItem as discardInventoryItemForGame } from './ui/InventoryUI.js';
import { renderInventory as renderInventoryForGame } from './ui/InventoryUI.js';
import { inspectItem as inspectItemForGame } from './ui/InventoryUI.js';
import { bindEvents as bindEventsForGame } from './engine/InputManager.js';
import { lockPointer as lockPointerForGame } from './engine/InputManager.js';
import { buildFloor as buildFloorForGame } from './world/LevelBuilder.js';
import { isWallAt as isWallAtForGame } from './world/LevelBuilder.js';
import { moveWithWallCollision as moveWithWallCollisionForGame } from './world/LevelBuilder.js';
import { collidesAt as collidesAtForGame } from './world/LevelBuilder.js';
import { revealFogAroundPlayer as revealFogAroundPlayerForGame } from './world/LevelBuilder.js';
import { spawnHordeWave as spawnHordeWaveForGame } from './world/Entities.js';
import { spawnEnemy as spawnEnemyForGame } from './world/Entities.js';
import { spawnBileSpit as spawnBileSpitForGame } from './world/Entities.js';
import { spawnBoss as spawnBossForGame } from './world/Entities.js';
import { spawnPlayerProjectile as spawnPlayerProjectileForGame } from './world/Entities.js';
import { triggerHitmarker as triggerHitmarkerForGame } from './world/Entities.js';
import { damageEnemy as damageEnemyForGame } from './world/Entities.js';
import { killEnemy as killEnemyForGame } from './world/Entities.js';
import { spawnBossProjectile as spawnBossProjectileForGame } from './world/Entities.js';
import { applyDamageToPlayer as applyDamageToPlayerForGame } from './world/Entities.js';
import { spawnChest as spawnChestForGame } from './world/Interactables.js';
import { spawnPortal as spawnPortalForGame } from './world/Interactables.js';
import { spawnShrine as spawnShrineForGame } from './world/Interactables.js';
import { spawnSwordInStone as spawnSwordInStoneForGame } from './world/Interactables.js';
import { spawnTerminal as spawnTerminalForGame } from './world/Interactables.js';
import { spawnGroundTelegraph as spawnGroundTelegraphForGame } from './world/Interactables.js';
import { handleInteract as handleInteractForGame } from './world/Interactables.js';


export class GameEngine {
            constructor() {
                this.canvas = document.getElementById('game-canvas');
                this.renderer = new THREE.WebGLRenderer({ canvas: this.canvas, antialias: false });
                this.renderer.setSize(window.innerWidth, window.innerHeight);
                this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

                this.scene = new THREE.Scene();
                this.scene.background = new THREE.Color(0x070609);
                this.scene.fog = new THREE.FogExp2(0x070609, 0.048);

                this.camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 280);
                this.scene.add(this.camera);

                this.levelGroup = new THREE.Group();
                this.scene.add(this.levelGroup);

                this.wallTex = TextureGenerator.createStoneWallTexture();
                this.floorTex = TextureGenerator.createFloorTexture();
                this.hedgeTex = TextureGenerator.createHedgeWallTexture();
                this.gardenFloorTex = TextureGenerator.createGardenFloorTexture();
                this.marsWallTex = TextureGenerator.createMarsWallTexture();
                this.marsFloorTex = TextureGenerator.createMarsFloorTexture();
                this.moonWallTex = TextureGenerator.createMoonWallTexture();
                this.moonFloorTex = TextureGenerator.createMoonFloorTexture();

                this.meta = loadMetaProgress();

                this.enemies = [];
                this.chests = [];
                this.shrines = [];
                this.swordsInStone = [];
                this.terminals = [];
                this.telegraphs = [];
                this.platforms = [];
                this.projectiles = [];
                this.enemyProjectiles = [];
                this.particles = [];
                this.portal = null;
                this.activeBoss = null;
                this.lastBossId = null;
                this.isHordeFloor = false;
                this.hordeRemainingToSpawn = 0;
                this.hordeTotalCount = 100;
                this.hordeArenaRoom = null;
                this.cannonQueued = false;
                this.runPoints = 0;
                this.revives = 0;
                this.bonusPointsEarned = 0;
                this.draggedInvIndex = null;
                this.draggedEquipSlot = null;

                this.ambientLight = new THREE.AmbientLight(0x2a2533, 0.55);
                this.scene.add(this.ambientLight);

                this.playerLight = new THREE.PointLight(0xffb74d, 1.65, 18, 1.4);
                this.camera.add(this.playerLight);

                this.viewmodelPivot = new THREE.Group();
                this.viewmodelPivot.position.set(0.36, -0.34, -0.55);
                this.camera.add(this.viewmodelPivot);

                this.isPlaying = false;
                this.isInventoryOpen = false;
                this.isGameOver = false;
                this.floor = 1;
                this.kills = 0;
                this.chestsOpened = 0;
                this.activeInteractable = null;

                this.player = {
                    pos: new THREE.Vector3(0, 1.7, 0),
                    vy: 0,
                    grounded: true,
                    yaw: 0, pitch: 0,
                    hp: 100, maxHp: 100,
                    shield: 0, maxShield: 0,
                    radius: 0.45,
                    hurtFlash: 0, healFlash: 0, screenShake: 0,
                    attackCooldown: 0, swingAnim: 0, bobTimer: 0
                };

                this.keys = {};
                this.mouseDown = false;
                this.inventory = [];
                this.equipped = { weapon: null, head: null, chest: null, boots: null, artifact: null };

                this.bindEvents();
                this.updateAltarUI();
                this.lastTime = performance.now();
                requestAnimationFrame((t) => this.loop(t));
            }

            bindEvents() {
                return bindEventsForGame(this);
            }

            buyUpgrade(key) {
                const cost = 2 + this.meta[key] * 2;
                if (this.meta.points < cost) return;
                this.meta.points -= cost;
                this.meta[key]++;
                saveMetaProgress(this.meta);
                sound.playEquip();
                this.updateAltarUI();
            }

            updateAltarUI() {
                return updateAltarUIForGame(this);
            }

            lockPointer() {
                return lockPointerForGame(this);
            }

            startNewGame() {
                sound.init();
                this.isPlaying = true;
                this.isGameOver = false;
                this.isInventoryOpen = false;
                this.floor = 1;
                this.kills = 0;
                this.chestsOpened = 0;
                this.runPoints = 0;
                this.revives = 0;
                this.bonusPointsEarned = 0;
                this.cannonQueued = false;

                this.player.hp = 100;
                this.player.maxHp = 100;
                this.player.shield = 0;
                this.player.maxShield = 0;
                this.player.hurtFlash = 0;
                this.player.healFlash = 0;
                this.player.screenShake = 0;
                this.player.attackCooldown = 0;

                this.equipped = { weapon: cloneItem('weak_pistol', 1), head: null, chest: null, boots: null, artifact: null };
                this.inventory = [cloneItem('crimson_potion', 1), cloneItem('rusty_crowbar', 1)];

                document.getElementById('start-screen').classList.add('hidden');
                document.getElementById('gameover-screen').classList.add('hidden');
                document.getElementById('inventory-modal').classList.add('hidden');
                document.getElementById('hud-layer').classList.remove('hidden');

                this.rebuildViewmodel();
                this.buildFloor(1);
                this.updateHUD();
                this.lockPointer();
            }

            buildFloor(floorNum) {
                return buildFloorForGame(this, floorNum);
            }

            spawnHordeWave(count) {
                return spawnHordeWaveForGame(this, count);
            }

            spawnEnemy(x, z, floor, isHordeMember = false) {
                return spawnEnemyForGame(this, x, z, floor, isHordeMember);
            }

            spawnBileSpit(enemy) {
                return spawnBileSpitForGame(this, enemy);
            }

            spawnBoss(x, z, floor) {
                return spawnBossForGame(this, x, z, floor);
            }

            spawnChest(x, z, isSTier = false, preferredDrop = null, isBossChest = false) {
                return spawnChestForGame(this, x, z, isSTier, preferredDrop, isBossChest);
            }

            spawnPortal(x, z, locked = false) {
                return spawnPortalForGame(this, x, z, locked);
            }

            spawnShrine(x, z, type) {
                return spawnShrineForGame(this, x, z, type);
            }

            spawnSwordInStone(x, z) {
                return spawnSwordInStoneForGame(this, x, z);
            }

            spawnTerminal(x, z) {
                return spawnTerminalForGame(this, x, z);
            }

            spawnGroundTelegraph(x, z, radius, damage, colorHex = 0xef4444) {
                return spawnGroundTelegraphForGame(this, x, z, radius, damage, colorHex);
            }

            rebuildViewmodel() {
                while (this.viewmodelPivot.children.length > 0) this.viewmodelPivot.remove(this.viewmodelPivot.children[0]);
                const weapon = this.equipped.weapon || cloneItem('rusty_crowbar', 1);
                this.viewmodelPivot.add(ItemModelFactory.buildMesh(weapon));
            }

            tryAttack() {
                if (this.player.attackCooldown > 0) return;
                const stats = this.getStats();
                this.player.attackCooldown = stats.cooldown;
                this.player.swingAnim = 1.0;
                sound.playAttack(stats.weaponType);

                const forward = new THREE.Vector3(0, 0, -1).applyQuaternion(this.camera.quaternion).normalize();
                if (stats.weaponType === 'melee') {
                    let hitAny = false;
                    for (let i = this.enemies.length - 1; i >= 0; i--) {
                        const enemy = this.enemies[i];
                        const toEnemy = new THREE.Vector3().subVectors(enemy.mesh.position.clone().add(new THREE.Vector3(0, 1.3, 0)), this.player.pos);
                        if (toEnemy.length() <= stats.range + enemy.radius && forward.angleTo(toEnemy.normalize()) < 0.68) {
                            this.damageEnemy(enemy, stats.damage);
                            hitAny = true;
                        }
                    }
                    if (hitAny) this.triggerHitmarker();
                } else if (stats.weaponType === 'shotgun') {
                    for (let p = 0; p < 5; p++) {
                        const dir = forward.clone();
                        dir.x += (Math.random() - 0.5) * 0.16;
                        dir.y += (Math.random() - 0.5) * 0.12;
                        dir.z += (Math.random() - 0.5) * 0.16;
                        this.spawnPlayerProjectile(dir.normalize(), Math.round(stats.damage / 5), 32, stats.color, stats.range);
                    }
                } else {
                    this.spawnPlayerProjectile(forward, stats.damage, stats.weaponType === 'energy' ? 38 : 34, stats.color, stats.range);
                }
            }

            spawnPlayerProjectile(dir, damage, speed, colorHex, range) {
                return spawnPlayerProjectileForGame(this, dir, damage, speed, colorHex, range);
            }

            triggerHitmarker() {
                return triggerHitmarkerForGame(this);
            }

            damageEnemy(enemy, amount) {
                return damageEnemyForGame(this, enemy, amount);
            }

            killEnemy(enemy) {
                return killEnemyForGame(this, enemy);
            }

            spawnBossProjectile(boss, spreadAngle = 0) {
                return spawnBossProjectileForGame(this, boss, spreadAngle);
            }

            handleInteract() {
                return handleInteractForGame(this);
            }

            addItemToSatchel(item, isSTier = false) {
                return addItemToSatchelForGame(this, item, isSTier);
            }

            toggleInventory(forceState = null) {
                return toggleInventoryForGame(this, forceState);
            }

            quickSwapWeapon(weaponIndex) {
                return quickSwapWeaponForGame(this, weaponIndex);
            }

            useOrEquipInventoryItem(index) {
                return useOrEquipInventoryItemForGame(this, index);
            }

            unequipSlot(slot) {
                return unequipSlotForGame(this, slot);
            }

            discardInventoryItem(index) {
                return discardInventoryItemForGame(this, index);
            }

            renderInventory() {
                return renderInventoryForGame(this);
            }

            inspectItem(item) {
                return inspectItemForGame(this, item);
            }

            getStats() {
                const w = this.equipped.weapon || cloneItem('rusty_crowbar', 1);
                let armor = 0, speedBonus = 0, lightBonus = w.lightBonus || 0, regen = 0, maxShield = 0, shieldRegen = 0;
                for (const slot of ['head', 'chest', 'boots', 'artifact']) {
                    const eq = this.equipped[slot];
                    if (eq) {
                        armor += eq.armor || 0;
                        speedBonus += eq.speedBonus || 0;
                        lightBonus += eq.lightBonus || 0;
                        regen += eq.regen || 0;
                        maxShield += eq.maxShield || 0;
                        shieldRegen += eq.shieldRegen || 0;
                    }
                }
                return {
                    weapon: w, damage: w.damage, cooldown: w.cooldown, range: w.range, weaponType: w.weaponType, color: w.color,
                    armor, dr: Math.min(0.75, armor / (armor + 100)), speedMult: Math.max(0.65, 1 + speedBonus),
                    lightRadius: 18 + lightBonus, regen, maxShield, shieldRegen
                };
            }

            applyDamageToPlayer(rawDmg, dr) {
                return applyDamageToPlayerForGame(this, rawDmg, dr);
            }

            update(dt) {
                if (!this.isPlaying || this.isInventoryOpen || this.isGameOver) return;

                const stats = this.getStats();
                this.playerLight.distance = stats.lightRadius;
                this.player.maxShield = stats.maxShield;

                // Passive Artifact Regen & Magic Shield Recharge
                if (stats.regen > 0 && this.player.hp < this.player.maxHp) {
                    this.player.hp = Math.min(this.player.maxHp, this.player.hp + stats.regen * dt);
                }
                if (stats.maxShield > 0 && this.player.shield < stats.maxShield) {
                    this.player.shield = Math.min(stats.maxShield, this.player.shield + stats.shieldRegen * dt);
                }

                // Stream in 100-Ambrose Horde waves smoothly
                if (this.isHordeFloor && this.hordeRemainingToSpawn > 0) {
                    const activeHorde = this.enemies.filter(e => e.isHordeMember).length;
                    if (activeHorde < 35) this.spawnHordeWave(Math.min(20, 40 - activeHorde));
                }

                if (this.player.attackCooldown > 0) this.player.attackCooldown = Math.max(0, this.player.attackCooldown - dt);
                if (this.mouseDown && this.player.attackCooldown <= 0) this.tryAttack();

                const sprinting = this.keys['ShiftLeft'] || this.keys['ShiftRight'];
                const baseSpeed = (sprinting ? 8.8 : 6.0) * stats.speedMult;
                const forward = new THREE.Vector3(-Math.sin(this.player.yaw), 0, -Math.cos(this.player.yaw));
                const right = new THREE.Vector3(Math.cos(this.player.yaw), 0, -Math.sin(this.player.yaw));
                const moveDir = new THREE.Vector3();
                if (this.keys['KeyW'] || this.keys['ArrowUp']) moveDir.add(forward);
                if (this.keys['KeyS'] || this.keys['ArrowDown']) moveDir.sub(forward);
                if (this.keys['KeyD'] || this.keys['ArrowRight']) moveDir.add(right);
                if (this.keys['KeyA'] || this.keys['ArrowLeft']) moveDir.sub(right);

                if (moveDir.lengthSq() > 0) {
                    moveDir.normalize();
                    this.moveWithWallCollision(this.player.pos, moveDir.x * baseSpeed * dt, moveDir.z * baseSpeed * dt, this.player.radius);
                    this.player.bobTimer += dt * (sprinting ? 13 : 9);
                    this.revealFogAroundPlayer();
                }

                // Vertical Parkour Physics (Jump & Platforms)
                this.player.vy -= 22 * dt;
                this.player.pos.y += this.player.vy * dt;
                let floorY = 0;
                for (const pl of this.platforms) {
                    if (Math.abs(this.player.pos.x - pl.x) <= pl.hw + 0.2 && Math.abs(this.player.pos.z - pl.z) <= pl.hd + 0.2) {
                        if (this.player.pos.y - 1.7 >= pl.topY - 0.6) floorY = Math.max(floorY, pl.topY);
                    }
                }
                if (this.player.pos.y <= floorY + 1.7) {
                    this.player.pos.y = floorY + 1.7;
                    this.player.vy = 0;
                    this.player.grounded = true;
                }

                // Camera head-bob & screen shake offsets
                const bobY = Math.sin(this.player.bobTimer) * 0.045;
                let shakeX = 0;
                let shakeY = 0;
                if (this.player.screenShake > 0) {
                    this.player.screenShake = Math.max(0, this.player.screenShake - dt * 1.8);
                    shakeX = (Math.random() - 0.5) * this.player.screenShake * 0.35;
                    shakeY = (Math.random() - 0.5) * this.player.screenShake * 0.35;
                }

                this.camera.position.set(this.player.pos.x + shakeX, this.player.pos.y + bobY + shakeY, this.player.pos.z);
                this.camera.quaternion.setFromEuler(new THREE.Euler(this.player.pitch, this.player.yaw, 0, 'YXZ'));

                if (this.player.swingAnim > 0) this.player.swingAnim = Math.max(0, this.player.swingAnim - dt * 4.5);
                const swing = Math.sin(this.player.swingAnim * Math.PI);
                this.viewmodelPivot.position.set(0.36 - swing * 0.14, -0.34 - swing * 0.08 + Math.cos(this.player.bobTimer) * 0.012, -0.55 - swing * 0.18);
                this.viewmodelPivot.rotation.x = -swing * 0.65;
                this.updateTargetIndicator();

                const vig = document.getElementById('vignette');
                if (this.player.hurtFlash > 0) {
                    this.player.hurtFlash = Math.max(0, this.player.hurtFlash - dt * 2.8);
                    vig.style.boxShadow = `inset 0 0 90px rgba(220, 38, 38, ${this.player.hurtFlash * 0.75})`;
                } else if (this.player.healFlash > 0) {
                    this.player.healFlash = Math.max(0, this.player.healFlash - dt * 2.2);
                    vig.style.boxShadow = `inset 0 0 80px rgba(34, 197, 94, ${this.player.healFlash * 0.55})`;
                } else {
                    vig.style.boxShadow = 'none';
                }

                // Player Projectiles
                for (let i = this.projectiles.length - 1; i >= 0; i--) {
                    const p = this.projectiles[i];
                    p.life -= dt;
                    p.mesh.position.addScaledVector(p.vel, dt);
                    let destroy = p.life <= 0 || this.isWallAt(p.mesh.position.x, p.mesh.position.z);
                    if (!destroy) {
                        for (let j = this.enemies.length - 1; j >= 0; j--) {
                            const enemy = this.enemies[j];
                            const dx = p.mesh.position.x - enemy.mesh.position.x;
                            const dz = p.mesh.position.z - enemy.mesh.position.z;
                            if (dx * dx + dz * dz <= (enemy.radius * 0.82) ** 2) {
                                this.damageEnemy(enemy, p.damage);
                                this.triggerHitmarker();
                                destroy = true;
                                break;
                            }
                        }
                    }
                    if (destroy) {
                        this.levelGroup.remove(p.mesh);
                        this.projectiles.splice(i, 1);
                    }
                }

                // Enemy Projectiles
                for (let i = this.enemyProjectiles.length - 1; i >= 0; i--) {
                    const ep = this.enemyProjectiles[i];
                    ep.life -= dt;
                    ep.mesh.position.addScaledVector(ep.vel, dt);
                    let destroy = ep.life <= 0 || this.isWallAt(ep.mesh.position.x, ep.mesh.position.z);
                    if (!destroy) {
                        const dx = ep.mesh.position.x - this.player.pos.x;
                        const dz = ep.mesh.position.z - this.player.pos.z;
                        if (dx * dx + dz * dz <= (this.player.radius + 0.3) ** 2) {
                            this.applyDamageToPlayer(ep.damage, stats.dr);
                            this.player.hurtFlash = 1.0;
                            this.player.screenShake = 0.25;
                            sound.playPlayerHurt();
                            this.updateHUD();
                            destroy = true;
                            if (this.player.hp <= 0) { this.triggerGameOver(); return; }
                        }
                    }
                    if (destroy) {
                        this.levelGroup.remove(ep.mesh);
                        this.enemyProjectiles.splice(i, 1);
                    }
                }

                // Ground telegraphs
                for (let i = this.telegraphs.length - 1; i >= 0; i--) {
                    const telegraph = this.telegraphs[i];
                    telegraph.timer -= dt;
                    const pulse = 1 + (1.05 - telegraph.timer) * 0.16;
                    telegraph.mesh.scale.set(pulse, pulse, pulse);
                    telegraph.mesh.material.opacity = Math.min(0.78, 0.38 + (1.05 - telegraph.timer) * 0.34);

                    if (telegraph.timer <= 0) {
                        const distance = Math.hypot(this.player.pos.x - telegraph.x, this.player.pos.z - telegraph.z);
                        if (distance <= telegraph.radius) {
                            this.applyDamageToPlayer(telegraph.damage, stats.dr);
                            this.player.hurtFlash = 1.0;
                            this.player.screenShake = 0.35;
                            sound.playPlayerHurt();
                            this.updateHUD();
                            if (this.player.hp <= 0) {
                                this.triggerGameOver();
                                return;
                            }
                        }
                        this.levelGroup.remove(telegraph.mesh);
                        this.telegraphs.splice(i, 1);
                    }
                }

                // Enemies & Boss AI
                for (const enemy of this.enemies) {
                    const toPlayer = new THREE.Vector3().subVectors(this.player.pos, enemy.mesh.position);
                    toPlayer.y = 0;
                    const dist = toPlayer.length();
                    if (dist < (enemy.isBoss ? 28 : 17)) {
                        if (!enemy.alerted && enemy.isBoss) {
                            sound.playBossRoar();
                            document.getElementById('boss-hud').classList.remove('hidden');
                            document.getElementById('boss-name').textContent = enemy.name;
                            document.getElementById('boss-subtitle').textContent = enemy.subtitle;
                        }
                        enemy.alerted = true;
                    }
                    if (enemy.alerted) {
                        const dir = toPlayer.clone().normalize();
                        enemy.mesh.rotation.y = Math.atan2(dir.x, dir.z);

                        if (enemy.isBoss) {
                            enemy.rangedTimer -= dt;
                            if (enemy.rangedTimer <= 0 && dist > 3.5) {
                                enemy.rangedTimer = Math.max(1.35, 2.35 - Math.floor(this.floor / 3) * 0.15);
                                enemy.windupTimer = 0.28;
                                enemy.patternStep = (enemy.patternStep || 0) + 1;
                                sound.playBossRoar();
                                if (enemy.id === 'barnabas' || enemy.id === 'malakor') {
                                    if (enemy.patternStep % 2 === 1) {
                                        // Cross-line floor threat pattern
                                        for (let k = -2; k <= 2; k++) {
                                            this.spawnGroundTelegraph(this.player.pos.x + k * 3.2, this.player.pos.z, 2.1, enemy.damage * 1.1, 0xef4444);
                                            if (k !== 0) this.spawnGroundTelegraph(this.player.pos.x, this.player.pos.z + k * 3.2, 2.1, enemy.damage * 1.1, 0xef4444);
                                        }
                                    } else {
                                        // Targeted ring + 360 nova burst
                                        this.spawnGroundTelegraph(this.player.pos.x, this.player.pos.z, 3.0, enemy.damage * 1.25, 0xef4444);
                                        for (let a = 0; a < 10; a++) this.spawnBossProjectile(enemy, (a / 10) * Math.PI * 2);
                                    }
                                } else {
                                    if (enemy.patternStep % 2 === 0) {
                                        // 360-degree nova projectile burst
                                        const ringCount = 12;
                                        for (let a = 0; a < ringCount; a++) this.spawnBossProjectile(enemy, (a / ringCount) * Math.PI * 2);
                                    } else {
                                        const count = enemy.volleyCount || 5;
                                        const step = 0.15;
                                        const startAngle = -((count - 1) * step) / 2;
                                        for (let v = 0; v < count; v++) this.spawnBossProjectile(enemy, startAngle + v * step);
                                    }
                                }
                            }
                        } else if (enemy.isRanged) {
                            enemy.spitTimer -= dt;
                            if (enemy.spitTimer <= 0.32 && enemy.spitTimer > 0 && dist <= 17.5) enemy.windupTimer = 0.12;
                            if (enemy.spitTimer <= 0 && dist <= 17.5) {
                                enemy.spitTimer = Math.max(1.75, 2.6 - this.floor * 0.06);
                                this.spawnBileSpit(enemy);
                            }
                        }

                        const reach = enemy.radius + this.player.radius + 0.55;
                        if (dist > reach) {
                            this.moveWithWallCollision(enemy.mesh.position, dir.x * enemy.speed * dt, dir.z * enemy.speed * dt, enemy.radius * 0.75);
                            enemy.waddlePhase += dt * (enemy.isBoss ? 5.8 : enemy.waddleRate);
                            enemy.mesh.rotation.z = Math.sin(enemy.waddlePhase) * 0.08;
                            enemy.mesh.position.y = Math.abs(Math.sin(enemy.waddlePhase)) * 0.07;
                        } else {
                            enemy.attackTimer += dt;
                            enemy.leftArm.rotation.x = Math.PI / 2.4 + Math.sin(enemy.attackTimer * 8) * 0.5;
                            enemy.rightArm.rotation.x = Math.PI / 2.4 + Math.sin(enemy.attackTimer * 8) * 0.5;
                            if (enemy.attackTimer >= (enemy.isBoss ? 0.85 : enemy.attackCooldown)) {
                                enemy.attackTimer = 0;
                                this.applyDamageToPlayer(enemy.damage, stats.dr);
                                this.player.hurtFlash = 1.0;
                                this.player.screenShake = enemy.isBoss ? 0.35 : 0.22;
                                sound.playPlayerHurt();
                                this.updateHUD();
                                if (this.player.hp <= 0) { this.triggerGameOver(); return; }
                            }
                        }
                    }

                    const bs = enemy.baseScale;
                    if (enemy.hitFlash > 0) {
                        enemy.hitFlash -= dt;
                        enemy.mesh.scale.set(bs.x * 1.07, bs.y * 1.07, bs.z * 1.07);
                    } else if (enemy.windupTimer > 0) {
                        enemy.windupTimer -= dt;
                        enemy.mesh.scale.set(bs.x * 1.1, bs.y * 0.94, bs.z * 1.1);
                    } else {
                        enemy.mesh.scale.copy(bs);
                    }
                }

                // Keep Boss Health Bar live and synced while boss is active
                if (this.activeBoss && this.activeBoss.alerted) {
                    const bHud = document.getElementById('boss-hud');
                    bHud.classList.remove('hidden');
                    const bHp = Math.max(0, Math.ceil(this.activeBoss.hp));
                    document.getElementById('boss-hp-text').textContent = `${bHp} / ${this.activeBoss.maxHp}`;
                    document.getElementById('boss-hp-bar').style.width = `${(bHp / this.activeBoss.maxHp) * 100}%`;
                }

                // Update & clean up any active particles
                for (let i = this.particles.length - 1; i >= 0; i--) {
                    const pt = this.particles[i];
                    pt.life -= dt;
                    if (pt.life <= 0) {
                        this.levelGroup.remove(pt.mesh);
                        this.particles.splice(i, 1);
                    } else {
                        pt.vel.y -= 14 * dt;
                        pt.mesh.position.addScaledVector(pt.vel, dt);
                    }
                }

                // Solid Enemy-to-Enemy Separation so Ambroses never merge together
                for (let i = 0; i < this.enemies.length; i++) {
                    const a = this.enemies[i];
                    for (let j = i + 1; j < this.enemies.length; j++) {
                        const b = this.enemies[j];
                        const dx = b.mesh.position.x - a.mesh.position.x;
                        const dz = b.mesh.position.z - a.mesh.position.z;
                        const minDist = a.radius + b.radius;
                        const d2 = dx * dx + dz * dz;
                        if (d2 > 0.0001 && d2 < minDist * minDist) {
                            const d = Math.sqrt(d2);
                            const push = (minDist - d) * 0.5;
                            const nx = dx / d, nz = dz / d;
                            this.moveWithWallCollision(a.mesh.position, -nx * push, -nz * push, a.radius * 0.65);
                            this.moveWithWallCollision(b.mesh.position, nx * push, nz * push, b.radius * 0.65);
                        }
                    }
                }

                // Proximity Interactables & Prompt
                this.activeInteractable = null;
                const promptEl = document.getElementById('interact-prompt');

                for (const chest of this.chests) {
                    if (chest.opened && chest.openAnim < 1) {
                        chest.openAnim = Math.min(1, chest.openAnim + dt * 3.5);
                        chest.lidPivot.rotation.x = -chest.openAnim * (Math.PI / 2.2);
                        chest.light.intensity = (chest.isSTier ? 1.8 : 0.7) * (1 - chest.openAnim);
                    }
                    if (!chest.opened && chest.mesh.position.distanceTo(new THREE.Vector3(this.player.pos.x, 0, this.player.pos.z)) < 2.9) {
                        this.activeInteractable = { type: 'chest', obj: chest };
                        promptEl.innerHTML = chest.isSTier
                            ? `Press <span class="text-pink-400 font-bold">[E]</span> to Open <span class="text-amber-300 font-bold">S-TIER BOSS CHEST</span>`
                            : `Press <span class="text-amber-400 font-bold">[E]</span> to Open Treasure Chest`;
                        promptEl.classList.remove('hidden');
                    }
                }
                for (const sh of this.shrines) {
                    if (!sh.used && sh.mesh.position.distanceTo(new THREE.Vector3(this.player.pos.x, 0, this.player.pos.z)) < 2.9) {
                        this.activeInteractable = { type: 'shrine', obj: sh };
                        const label = sh.type === 'revive' ? 'Phoenix Shrine (Extra Life)' : sh.type === 'maxhp' ? 'Shrine of Vitality (+30 Max HP)' : 'Shrine of Ascension (+3 Points)';
                        promptEl.innerHTML = `Press <span class="text-emerald-400 font-bold">[E]</span> to Activate <span class="text-white font-bold">${label}</span>`;
                        promptEl.classList.remove('hidden');
                    }
                }
                for (const sw of this.swordsInStone) {
                    if (!sw.tried && sw.mesh.position.distanceTo(new THREE.Vector3(this.player.pos.x, 0, this.player.pos.z)) < 2.9) {
                        this.activeInteractable = { type: 'sword', obj: sw };
                        promptEl.innerHTML = `Press <span class="text-cyan-300 font-bold">[E]</span> to Attempt <span class="text-amber-300 font-bold">Sword in the Stone (1%)</span>`;
                        promptEl.classList.remove('hidden');
                    }
                }
                for (const term of this.terminals) {
                    if (!term.used && term.mesh.position.distanceTo(new THREE.Vector3(this.player.pos.x, 0, this.player.pos.z)) < 2.8) {
                        this.activeInteractable = { type: 'terminal', obj: term };
                        promptEl.innerHTML = `Press <span class="text-cyan-400 font-bold">[E]</span> to Arm <span class="text-white font-bold">Orbital Boss Cannon</span>`;
                        promptEl.classList.remove('hidden');
                    }
                }
                if (this.portal && this.portal.mesh.position.distanceTo(new THREE.Vector3(this.player.pos.x, 0, this.player.pos.z)) < 2.8) {
                    this.activeInteractable = { type: 'portal', obj: this.portal };
                    promptEl.innerHTML = this.portal.locked
                        ? `<span class="text-red-400 font-bold">SEALED:</span> Defeat the Floor Boss First!`
                        : `Press <span class="text-purple-400 font-bold">[E]</span> to Descend Stairs to Floor ${this.floor + 1}`;
                    promptEl.classList.remove('hidden');
                }
                if (!this.activeInteractable) promptEl.classList.add('hidden');
            }

            updateTargetIndicator() {
                return updateTargetIndicatorForGame(this);
            }

            updateHUD() {
                return updateHUDForGame(this);
            }

            renderMinimap() {
                return renderMinimapForGame(this);
            }

            isWallAt(wx, wz) {
                return isWallAtForGame(this, wx, wz);
            }
            moveWithWallCollision(pos, dx, dz, radius) {
                return moveWithWallCollisionForGame(this, pos, dx, dz, radius);
            }
            collidesAt(wx, wz, r) {
                return collidesAtForGame(this, wx, wz, r);
            }
            revealFogAroundPlayer() {
                return revealFogAroundPlayerForGame(this);
            }
            showToast(message, colorClass = 'text-amber-300') {
                return showToastForGame(this, message, colorClass);
            }
            triggerGameOver() {
                return triggerGameOverForGame(this);
            }
            loop(now) {
                const dt = Math.min(0.05, (now - this.lastTime) / 1000);
                this.lastTime = now;
                this.update(dt);
                if (this.isPlaying && !this.isGameOver) this.renderMinimap();
                this.renderer.render(this.scene, this.camera);
                requestAnimationFrame((t) => this.loop(t));
            }
        }
