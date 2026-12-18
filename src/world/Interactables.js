import { sound } from '../engine/SoundEngine.js';
import { cloneItem, rollLootItem, rollSTierItem } from '../data/items.js';

export function spawnChest(game, x, z, isSTier = false, preferredDrop = null, isBossChest = false) {
                const group = new THREE.Group();
                group.position.set(x, 0, z);
                if (isSTier) group.scale.setScalar(1.3);
                const woodMat = new THREE.MeshStandardMaterial({ color: isSTier ? 0x831843 : 0x6b3e26, roughness: 0.7 });
                const ironMat = new THREE.MeshStandardMaterial({ color: isSTier ? 0xfbbf24 : 0xd97706, metalness: 0.85, roughness: 0.2 });
                const base = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.65, 0.8), woodMat);
                base.position.y = 0.325;
                const lidPivot = new THREE.Group();
                lidPivot.position.set(0, 0.65, -0.4);
                const lid = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.26, 0.8), woodMat);
                lid.position.set(0, 0.13, 0.4);
                const lock = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.22, 0.08), ironMat);
                lock.position.set(0, 0.02, 0.81);
                lidPivot.add(lid, lock);
                const light = new THREE.PointLight(isSTier ? 0xf43f5e : 0xfbbf24, isSTier ? 1.8 : 0.7, 9);
                light.position.set(0, 1.2, 0);
                group.add(base, lidPivot, light);
                game.levelGroup.add(group);
                game.chests.push({ mesh: group, lidPivot, light, opened: false, openAnim: 0, isSTier, preferredDrop, isBossChest });
            
}

export function spawnPortal(game, x, z, locked = false) {
                const group = new THREE.Group();
                group.position.set(x, 0, z);
                const stoneMat = new THREE.MeshStandardMaterial({ color: 0x52525b, roughness: 0.85 });
                const railMat = new THREE.MeshStandardMaterial({
                    color: locked ? 0xef4444 : 0xa855f7,
                    emissive: locked ? 0x7f1d1d : 0x581c87,
                    emissiveIntensity: 0.65
                });
                for (let s = 0; s < 5; s++) {
                    const step = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.22, 0.55), stoneMat);
                    step.position.set(0, 0.12 - s * 0.16, -0.9 + s * 0.48);
                    group.add(step);
                }
                const leftWall = new THREE.Mesh(new THREE.BoxGeometry(0.28, 1.35, 2.7), stoneMat);
                leftWall.position.set(-1.3, 0.65, 0);
                const rightWall = leftWall.clone(); rightWall.position.set(1.3, 0.65, 0);
                const railL = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.12, 2.75), railMat);
                railL.position.set(-1.3, 1.36, 0);
                const railR = railL.clone(); railR.position.set(1.3, 1.36, 0);
                const shaft = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.1, 2.6), new THREE.MeshBasicMaterial({ color: 0x050507 }));
                shaft.position.set(0, -0.68, 0);
                const portalLight = new THREE.PointLight(locked ? 0xef4444 : 0xa855f7, 1.8, 12);
                portalLight.position.set(0, 1.6, 0);
                group.add(leftWall, rightWall, railL, railR, shaft, portalLight);
                game.levelGroup.add(group);
                game.portal = { mesh: group, railMat, portalLight, locked };
            
}

export function spawnShrine(game, x, z, type) {
                const group = new THREE.Group();
                group.position.set(x, 0, z);
                const color = type === 'revive' ? 0xfbbf24 : type === 'maxhp' ? 0x22c55e : 0xa855f7;
                const base = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.72, 1.15, 8), new THREE.MeshStandardMaterial({ color: 0x3f3f46, roughness: 0.75 }));
                base.position.y = 0.575;
                const orb = new THREE.Mesh(new THREE.OctahedronGeometry(0.34, 0), new THREE.MeshBasicMaterial({ color }));
                orb.position.y = 1.65;
                const light = new THREE.PointLight(color, 1.5, 9);
                light.position.y = 1.65;
                group.add(base, orb, light);
                game.levelGroup.add(group);
                game.shrines.push({ mesh: group, orb, light, type, used: false });
            
}

export function spawnSwordInStone(game, x, z) {
                const group = new THREE.Group();
                group.position.set(x, 0, z);
                const rock = new THREE.Mesh(new THREE.DodecahedronGeometry(0.85, 0), new THREE.MeshStandardMaterial({ color: 0x52525b, roughness: 0.95 }));
                rock.scale.set(1.2, 0.7, 1.1); rock.position.y = 0.35;
                const blade = new THREE.Mesh(new THREE.BoxGeometry(0.14, 1.65, 0.04), new THREE.MeshBasicMaterial({ color: 0x38bdf8 }));
                blade.position.y = 1.35; blade.rotation.z = 0.08;
                const guard = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.08, 0.1), new THREE.MeshStandardMaterial({ color: 0xfbbf24, metalness: 0.85, roughness: 0.2 }));
                guard.position.set(0.05, 1.98, 0); guard.rotation.z = 0.08;
                const light = new THREE.PointLight(0x38bdf8, 2.0, 11);
                light.position.y = 1.8;
                group.add(rock, blade, guard, light);
                game.levelGroup.add(group);
                game.swordsInStone.push({ mesh: group, light, tried: false });
            
}

export function spawnTerminal(game, x, z) {
                const group = new THREE.Group();
                group.position.set(x, 0, z);
                const body = new THREE.Mesh(new THREE.BoxGeometry(0.95, 1.55, 0.7), new THREE.MeshStandardMaterial({ color: 0x27272a, metalness: 0.65, roughness: 0.35 }));
                body.position.y = 0.775;
                const screen = new THREE.Mesh(new THREE.PlaneGeometry(0.7, 0.45), new THREE.MeshBasicMaterial({ color: 0x22d3ee }));
                screen.position.set(0, 1.18, 0.36);
                const light = new THREE.PointLight(0x06b6d4, 1.4, 8);
                light.position.set(0, 1.3, 0.6);
                group.add(body, screen, light);
                game.levelGroup.add(group);
                game.terminals.push({ mesh: group, screen, light, used: false });
            
}

export function spawnGroundTelegraph(game, x, z, radius, damage, colorHex = 0xef4444) {
                const ring = new THREE.Mesh(
                    new THREE.RingGeometry(radius * 0.25, radius, 24),
                    new THREE.MeshBasicMaterial({ color: colorHex, transparent: true, opacity: 0.62, side: THREE.DoubleSide })
                );
                ring.rotation.x = -Math.PI / 2;
                ring.position.set(x, 0.06, z);
                game.levelGroup.add(ring);
                game.telegraphs.push({ mesh: ring, x, z, radius, damage, timer: 1.05, color: colorHex });
            
}

export function handleInteract(game) {
                if (!game.activeInteractable) return;
                if (game.activeInteractable.type === 'chest') {
                    const chest = game.activeInteractable.obj;
                    if (chest.opened) return;
                    chest.opened = true;
                    game.chestsOpened++;
                    if (chest.isSTier) {
                        sound.playSTierFanfare();
                        const lvl = Math.max(1, game.floor + Math.floor(game.meta.qualityLevel / 2));
                        game.addItemToSatchel(rollSTierItem(chest.preferredDrop, lvl), true);
                        if (chest.isBossChest) {
                            game.addItemToSatchel(rollLootItem(game.floor, game.meta.qualityLevel, 'weapon'));
                            game.addItemToSatchel(rollLootItem(game.floor, game.meta.qualityLevel, ['head', 'chest', 'boots'][Math.floor(Math.random() * 3)]));
                            game.addItemToSatchel(rollLootItem(game.floor, game.meta.qualityLevel, 'artifact'));
                        }
                        if (game.inventory.length < 20) game.addItemToSatchel(cloneItem('ambrosia_elixir', lvl));
                    } else {
                        sound.playChestOpen();
                        game.addItemToSatchel(rollLootItem(game.floor, game.meta.qualityLevel));
                        if (Math.random() < 0.45) game.addItemToSatchel(rollLootItem(game.floor, game.meta.qualityLevel));
                    }
                    game.updateHUD();
                } else if (game.activeInteractable.type === 'shrine') {
                    const sh = game.activeInteractable.obj;
                    if (sh.used) return;
                    sh.used = true;
                    sh.light.intensity = 0;
                    sh.orb.visible = false;
                    sound.playSTierFanfare();
                    if (sh.type === 'maxhp') {
                        game.player.maxHp += 30;
                        game.player.hp += 30;
                        game.showToast('💚 Shrine of Vitality: +30 Max HP!', 'text-emerald-400');
                    } else if (sh.type === 'revive') {
                        game.revives++;
                        game.showToast('✨ Phoenix Shrine: +1 Extra Life Granted!', 'text-amber-300');
                    } else {
                        game.bonusPointsEarned += 3;
                        game.runPoints += 3;
                        game.showToast('🔮 Shrine of Ascension: +3 Bonus Descent Points!', 'text-purple-300');
                    }
                    game.updateHUD();
                } else if (game.activeInteractable.type === 'sword') {
                    const sw = game.activeInteractable.obj;
                    if (sw.tried) return;
                    sw.tried = true;
                    if (Math.random() < 0.01) {
                        sound.playSTierFanfare();
                        const mythic = cloneItem('excalibur_stone_blade', game.floor + Math.floor(game.meta.qualityLevel / 2));
                        game.addItemToSatchel(mythic, true);
                        sw.light.intensity = 0;
                        game.showToast('👑 MIRACLE! You pulled the Sovereign Blade from the Stone!', 'text-cyan-300');
                    } else {
                        sound.playHit();
                        game.showToast('The blade refuses to budge... (1% chance)', 'text-zinc-400');
                    }
                    game.updateHUD();
                } else if (game.activeInteractable.type === 'terminal') {
                    const term = game.activeInteractable.obj;
                    if (term.used) return;
                    term.used = true;
                    game.cannonQueued = true;
                    term.light.intensity = 0.2;
                    sound.playEquip();
                    const estDmg = Math.max(120, Math.round(120 + game.runPoints * 55));
                    game.showToast(`🛰️ Orbital Cannon Armed for Next Boss (~${estDmg} DMG)!`, 'text-cyan-300');
                } else if (game.activeInteractable.type === 'portal') {
                    if (game.portal && game.portal.locked) {
                        game.showToast(game.isHordeFloor ? 'Eliminate the remaining Horde to unseal the Stairs!' : 'Defeat the Floor Boss to unseal the Stairs!', 'text-red-400');
                        return;
                    }
                    sound.playPortal();
                    game.floor++;
                    game.runPoints += 1;
                    game.player.hp = Math.min(game.player.maxHp, game.player.hp + 20);
                    game.buildFloor(game.floor);
                    game.updateHUD();
                }
            
}
