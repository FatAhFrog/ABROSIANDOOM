import { TILE_SIZE } from '../constants.js';
import { sound } from '../engine/SoundEngine.js';
import { selectEnemyVariant } from '../data/enemies.js';
import { BOSS_DEFINITIONS, selectBoss } from '../data/bosses.js';

export function spawnHordeWave(game, count) {
                if (!game.hordeArenaRoom || game.hordeRemainingToSpawn <= 0) return;
                const toSpawn = Math.min(count, game.hordeRemainingToSpawn);
                const r = game.hordeArenaRoom;
                for (let i = 0; i < toSpawn; i++) {
                    const ex = (r.x + 1.5 + Math.random() * (r.w - 3)) * TILE_SIZE;
                    const ez = (r.y + 1.5 + Math.random() * (r.h - 3)) * TILE_SIZE;
                    game.spawnEnemy(ex, ez, game.floor, true);
                    game.hordeRemainingToSpawn--;
                }
            
}

export function spawnEnemy(game, x, z, floor, isHordeMember = false) {
                const enemyLevel = Math.max(1, floor + game.meta.difficultyLevel);
                const levelScale = 1 + (enemyLevel - 1) * 0.22;

    const variant = selectEnemyVariant(Math.random());
    const {
        id: variantId, name: baseName, coatColor, skinColor, eyeColor,
        hpMult, dmgMult, speed, scaleX, scaleY, scaleZ,
        attackCooldown, waddleRate, isRanged
    } = variant;

                const group = new THREE.Group();
                group.position.set(x, 0, z);
                group.scale.set(scaleX, scaleY, scaleZ);

                const skinMat = new THREE.MeshStandardMaterial({ color: skinColor, roughness: 0.8 });
                const coatMat = new THREE.MeshStandardMaterial({ color: coatColor, roughness: 0.85 });

                const belly = new THREE.Mesh(new THREE.SphereGeometry(0.75, 14, 12), coatMat);
                belly.scale.set(1.15, 1.05, 1.15);
                belly.position.set(0, 1.1, 0);
                group.add(belly);

                const head = new THREE.Mesh(new THREE.SphereGeometry(0.38, 12, 10), skinMat);
                head.position.set(0, 2.02, 0.08);
                group.add(head);

                const eyeMat = new THREE.MeshBasicMaterial({ color: eyeColor });
                const eyeL = new THREE.Mesh(new THREE.SphereGeometry(0.055, 6, 6), eyeMat);
                eyeL.position.set(-0.13, 2.06, 0.42);
                const eyeR = eyeL.clone();
                eyeR.position.set(0.13, 2.06, 0.42);
                group.add(eyeL, eyeR);

                const armGeo = new THREE.CylinderGeometry(0.16, 0.13, 0.85, 8);
                const leftArm = new THREE.Mesh(armGeo, skinMat);
                leftArm.position.set(-0.82, 1.4, 0.3); leftArm.rotation.x = Math.PI / 2.4;
                const rightArm = new THREE.Mesh(armGeo, skinMat);
                rightArm.position.set(0.82, 1.4, 0.3); rightArm.rotation.x = Math.PI / 2.4;
                group.add(leftArm, rightArm);

                game.levelGroup.add(group);

                const maxHp = Math.max(36, Math.round(68 * 2.8 * 0.62 * levelScale * hpMult * (isHordeMember ? 0.55 : 1)));
                game.enemies.push({
                    mesh: group, leftArm, rightArm, coatMat, skinMat,
                    baseCoatHex: coatColor, baseSkinHex: skinColor,
                    variant: variantId, level: enemyLevel,
                    name: `[${enemyLevel}] ${baseName}`,
                    hp: maxHp, maxHp,
                    damage: Math.max(4, Math.round(11 * levelScale * dmgMult)),
                    speed, radius: 0.85 * scaleX,
                    baseScale: new THREE.Vector3(scaleX, scaleY, scaleZ),
                    attackCooldown, waddleRate, isRanged,
                    spitTimer: 1.2 + Math.random() * 1.4,
                    windupTimer: 0, attackTimer: 0, hitFlash: 0,
                    waddlePhase: Math.random() * Math.PI * 2,
                    alerted: isHordeMember, isBoss: false, isHordeMember
                });
            
}

export function spawnBileSpit(game, enemy) {
                const start = enemy.mesh.position.clone().add(new THREE.Vector3(0, 1.85, 0));
                const dir = new THREE.Vector3().subVectors(game.player.pos, start).normalize();
                const mesh = new THREE.Mesh(new THREE.SphereGeometry(0.2, 8, 8), new THREE.MeshBasicMaterial({ color: 0x4ade80 }));
                mesh.position.copy(start).addScaledVector(dir, 0.9);
                game.levelGroup.add(mesh);
                game.enemyProjectiles.push({ mesh, vel: dir.multiplyScalar(14.5), damage: Math.round(enemy.damage * 0.85), life: 3.0, color: 0x4ade80 });
            
}

export function spawnBoss(game, x, z, floor) {
    const chosen = selectBoss(game.lastBossId);
                game.lastBossId = chosen;
    const bossDefinition = BOSS_DEFINITIONS[chosen];

                const bossLevel = Math.max(3, floor + game.meta.difficultyLevel * 2);
                const levelMult = 1 + (bossLevel - 3) * 0.22;
                const group = new THREE.Group();
                group.position.set(x, 0, z);

                const armGeo = new THREE.CylinderGeometry(0.24, 0.19, 1.1, 10);
                let bossData;

                if (chosen === 'kieth') {
                    group.scale.set(...bossDefinition.scale);
                    const skinMat = new THREE.MeshStandardMaterial({ color: bossDefinition.mesh.skinColor, roughness: 0.75 });
                    const robeMat = new THREE.MeshStandardMaterial({ color: bossDefinition.mesh.robeColor, roughness: 0.9 });
                    const riverMat = new THREE.MeshStandardMaterial({ color: bossDefinition.mesh.riverColor, roughness: 0.35, metalness: 0.25 });
                    const goldMat = new THREE.MeshStandardMaterial({ color: bossDefinition.mesh.goldColor, metalness: 0.85, roughness: 0.2 });
                    const belly = new THREE.Mesh(new THREE.SphereGeometry(0.95, 18, 16), robeMat);
                    belly.scale.set(1.22, 1.08, 1.22); belly.position.set(0, 1.38, 0);
                    const ring = new THREE.Mesh(new THREE.TorusGeometry(1.15, 0.16, 10, 24), riverMat);
                    ring.rotation.x = Math.PI / 2; ring.position.set(0, 1.15, 0);
                    const head = new THREE.Mesh(new THREE.SphereGeometry(0.46, 14, 12), skinMat);
                    head.position.set(0, 2.48, 0.1);
                    const crown = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.32, 0.28, 8), goldMat);
                    crown.position.set(0, 2.92, 0.1);
                    const leftArm = new THREE.Mesh(armGeo, skinMat);
                    leftArm.position.set(-1.05, 1.75, 0.35); leftArm.rotation.x = Math.PI / 2.4;
                    const rightArm = new THREE.Mesh(armGeo, skinMat);
                    rightArm.position.set(1.05, 1.75, 0.35); rightArm.rotation.x = Math.PI / 2.4;
                    group.add(belly, ring, head, crown, leftArm, rightArm, new THREE.PointLight(bossDefinition.mesh.lightColor, bossDefinition.mesh.lightIntensity, bossDefinition.mesh.lightDistance));
                    bossData = {
                        id: bossDefinition.id, name: `[${bossLevel}] ${bossDefinition.title}`, subtitle: bossDefinition.subtitle,
                        hp: Math.round(bossDefinition.hpBase * levelMult), damage: Math.round(bossDefinition.damageBase * levelMult), speed: bossDefinition.speed,
                        radius: bossDefinition.radius, baseScale: new THREE.Vector3(...bossDefinition.scale), projColor: bossDefinition.projColor,
                        projSpeed: bossDefinition.projSpeed, volleyCount: bossDefinition.volleyCount, guaranteedDrop: bossDefinition.guaranteedDrop, leftArm, rightArm
                    };
                } else if (chosen === 'mark') {
                    // Towering girth for Mark of Mold under the 16-unit vaulted ceiling
                    group.scale.set(...bossDefinition.scale);
                    const moldMat = new THREE.MeshStandardMaterial({ color: bossDefinition.mesh.moldColor, roughness: 0.9 });
                    const capMat = new THREE.MeshStandardMaterial({ color: bossDefinition.mesh.capColor, emissive: bossDefinition.mesh.emissiveColor, emissiveIntensity: 0.65 });
                    const belly = new THREE.Mesh(new THREE.SphereGeometry(0.95, 18, 16), moldMat);
                    belly.scale.set(1.3, 1.15, 1.3); belly.position.set(0, 1.42, 0);
                    const cap = new THREE.Mesh(new THREE.SphereGeometry(0.6, 12, 10, 0, Math.PI * 2, 0, Math.PI / 2), capMat);
                    cap.position.set(0, 2.95, 0.05);
                    const head = new THREE.Mesh(new THREE.SphereGeometry(0.45, 14, 12), moldMat);
                    head.position.set(0, 2.48, 0.14);
                    const leftArm = new THREE.Mesh(armGeo, moldMat);
                    leftArm.position.set(-1.15, 1.75, 0.38); leftArm.rotation.x = Math.PI / 2.4;
                    const rightArm = new THREE.Mesh(armGeo, moldMat);
                    rightArm.position.set(1.15, 1.75, 0.38); rightArm.rotation.x = Math.PI / 2.4;
                    group.add(belly, cap, head, leftArm, rightArm, new THREE.PointLight(bossDefinition.mesh.lightColor, bossDefinition.mesh.lightIntensity, bossDefinition.mesh.lightDistance));
                    bossData = {
                        id: bossDefinition.id, name: `[${bossLevel}] ${bossDefinition.title}`, subtitle: bossDefinition.subtitle,
                        hp: Math.round(bossDefinition.hpBase * levelMult), damage: Math.round(bossDefinition.damageBase * levelMult), speed: bossDefinition.speed,
                        radius: bossDefinition.radius, baseScale: new THREE.Vector3(...bossDefinition.scale), projColor: bossDefinition.projColor,
                        projSpeed: bossDefinition.projSpeed, volleyCount: bossDefinition.volleyCount, guaranteedDrop: bossDefinition.guaranteedDrop, leftArm, rightArm
                    };
                } else if (chosen === 'barnabas') {
                    // BOSS 3: Mikael of Mick (Ground-up red circle telegraph attacks)
                    group.scale.set(...bossDefinition.scale);
                    const pyreMat = new THREE.MeshStandardMaterial({ color: bossDefinition.mesh.pyreColor, roughness: 0.7 });
                    const goldMat = new THREE.MeshStandardMaterial({ color: bossDefinition.mesh.goldColor, emissive: bossDefinition.mesh.emissiveColor, emissiveIntensity: 0.5 });
                    const belly = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.85, 1.9, 12), pyreMat);
                    belly.position.y = 1.3;
                    const head = new THREE.Mesh(new THREE.SphereGeometry(0.42, 12, 12), goldMat);
                    head.position.set(0, 2.55, 0.08);
                    const leftArm = new THREE.Mesh(armGeo, pyreMat);
                    leftArm.position.set(-0.98, 1.8, 0.35); leftArm.rotation.x = Math.PI / 2.4;
                    const rightArm = new THREE.Mesh(armGeo, pyreMat);
                    rightArm.position.set(0.98, 1.8, 0.35); rightArm.rotation.x = Math.PI / 2.4;
                    group.add(belly, head, leftArm, rightArm, new THREE.PointLight(bossDefinition.mesh.lightColor, bossDefinition.mesh.lightIntensity, bossDefinition.mesh.lightDistance));
                    bossData = {
                        id: bossDefinition.id, name: `[${bossLevel}] ${bossDefinition.title}`, subtitle: bossDefinition.subtitle,
                        hp: Math.round(bossDefinition.hpBase * levelMult), damage: Math.round(bossDefinition.damageBase * levelMult), speed: bossDefinition.speed,
                        radius: bossDefinition.radius, baseScale: new THREE.Vector3(...bossDefinition.scale), projColor: bossDefinition.projColor,
                        projSpeed: bossDefinition.projSpeed, volleyCount: bossDefinition.volleyCount, guaranteedDrop: bossDefinition.guaranteedDrop, leftArm, rightArm
                    };
                } else {
                    // BOSS 4: Casadees Nuts (Ground-up red circle telegraph attacks)
                    group.scale.set(...bossDefinition.scale);
                    const voidMat = new THREE.MeshStandardMaterial({ color: bossDefinition.mesh.voidColor, roughness: 0.6 });
                    const glowMat = new THREE.MeshBasicMaterial({ color: bossDefinition.mesh.glowColor });
                    const belly = new THREE.Mesh(new THREE.SphereGeometry(0.92, 16, 14), voidMat);
                    belly.position.y = 1.45;
                    const head = new THREE.Mesh(new THREE.OctahedronGeometry(0.45, 0), glowMat);
                    head.position.set(0, 2.6, 0.08);
                    const leftArm = new THREE.Mesh(armGeo, voidMat);
                    leftArm.position.set(-1.1, 1.78, 0.35); leftArm.rotation.x = Math.PI / 2.4;
                    const rightArm = new THREE.Mesh(armGeo, voidMat);
                    rightArm.position.set(1.1, 1.78, 0.35); rightArm.rotation.x = Math.PI / 2.4;
                    group.add(belly, head, leftArm, rightArm, new THREE.PointLight(bossDefinition.mesh.lightColor, bossDefinition.mesh.lightIntensity, bossDefinition.mesh.lightDistance));
                    bossData = {
                        id: bossDefinition.id, name: `[${bossLevel}] ${bossDefinition.title}`, subtitle: bossDefinition.subtitle,
                        hp: Math.round(bossDefinition.hpBase * levelMult), damage: Math.round(bossDefinition.damageBase * levelMult), speed: bossDefinition.speed,
                        radius: bossDefinition.radius, baseScale: new THREE.Vector3(...bossDefinition.scale), projColor: bossDefinition.projColor,
                        projSpeed: bossDefinition.projSpeed, volleyCount: bossDefinition.volleyCount, guaranteedDrop: bossDefinition.guaranteedDrop, leftArm, rightArm
                    };
                }

                game.levelGroup.add(group);
                const bossObj = {
                    id: bossData.id, level: bossLevel, mesh: group, leftArm: bossData.leftArm, rightArm: bossData.rightArm,
                    name: bossData.name, subtitle: bossData.subtitle, hp: bossData.hp, maxHp: bossData.hp,
                    damage: bossData.damage, speed: bossData.speed, radius: bossData.radius, baseScale: bossData.baseScale,
                    projColor: bossData.projColor, projSpeed: bossData.projSpeed, volleyCount: bossData.volleyCount,
                    guaranteedDrop: bossData.guaranteedDrop, attackTimer: 0, rangedTimer: 1.6, windupTimer: 0, patternStep: 0, hitFlash: 0, waddlePhase: 0, alerted: false, isBoss: true
                };
                game.enemies.push(bossObj);
                game.activeBoss = bossObj;
            
}

export function spawnPlayerProjectile(game, dir, damage, speed, colorHex, range) {
                // Small precision needle projectile for articulate combat
                const mesh = new THREE.Mesh(new THREE.SphereGeometry(0.045, 6, 6), new THREE.MeshBasicMaterial({ color: colorHex || 0xfbbf24 }));
                mesh.position.copy(game.player.pos).addScaledVector(dir, 0.7);
                game.levelGroup.add(mesh);
                game.projectiles.push({ mesh, vel: dir.clone().multiplyScalar(speed), damage, life: range / speed, color: colorHex || 0xfbbf24 });
            
}

export function triggerHitmarker(game) {
                const hm = document.getElementById('hitmarker');
                hm.classList.remove('hidden');
                sound.playHit();
                clearTimeout(game.hmTimeout);
                game.hmTimeout = setTimeout(() => hm.classList.add('hidden'), 110);
            
}

export function damageEnemy(game, enemy, amount) {
                enemy.hp -= amount;
                enemy.hitFlash = 0.14;
                enemy.alerted = true;
                // Show progressive crimson damage tint on Ambrose models
                if (!enemy.isBoss && enemy.coatMat && enemy.skinMat) {
                    const dmgRatio = Math.max(0, Math.min(1, 1 - enemy.hp / enemy.maxHp));
                    const damageTint = new THREE.Color(0x991b1b);
                    enemy.coatMat.color.setHex(enemy.baseCoatHex).lerp(damageTint, dmgRatio * 0.85);
                    enemy.skinMat.color.setHex(enemy.baseSkinHex).lerp(damageTint, dmgRatio * 0.7);
                }
                if (enemy.isBoss && game.activeBoss === enemy) {
                    const bHud = document.getElementById('boss-hud');
                    bHud.classList.remove('hidden');
                    const bHp = Math.max(0, Math.ceil(enemy.hp));
                    document.getElementById('boss-hp-text').textContent = `${bHp} / ${enemy.maxHp}`;
                    document.getElementById('boss-hp-bar').style.width = `${(bHp / enemy.maxHp) * 100}%`;
                }
                if (enemy.hp <= 0) game.killEnemy(enemy);
            
}

export function killEnemy(game, enemy) {
                const idx = game.enemies.indexOf(enemy);
                if (idx === -1) return;
                game.enemies.splice(idx, 1);
                game.levelGroup.remove(enemy.mesh);
                game.kills++;
                sound.playZombieDeath();

                if (enemy.isHordeMember && game.isHordeFloor) {
                    const remaining = game.hordeRemainingToSpawn + game.enemies.filter(e => e.isHordeMember).length;
                    document.getElementById('boss-hp-text').textContent = `${remaining} / ${game.hordeTotalCount}`;
                    document.getElementById('boss-hp-bar').style.width = `${(remaining / game.hordeTotalCount) * 100}%`;
                    if (remaining <= 0) {
                        game.isHordeFloor = false;
                        document.getElementById('boss-hud').classList.add('hidden');
                        sound.playSTierFanfare();
                        game.player.screenShake = 0.45;
                        game.spawnChest(enemy.mesh.position.x, enemy.mesh.position.z, true, 'heart_of_ambrosia', true);
                        if (game.portal && game.portal.locked) {
                            game.portal.locked = false;
                            game.portal.railMat.color.setHex(0xa855f7);
                            game.portal.railMat.emissive.setHex(0x581c87);
                            game.portal.portalLight.color.setHex(0xa855f7);
                        }
                        game.showToast(`🏆 100-AMBROSE HORDE ANNIHILATED! S-Tier Spoils Spawned!`, 'text-pink-400');
                    }
                    game.updateHUD();
                    return;
                }

                if (enemy.isBoss) {
                    game.activeBoss = null;
                    document.getElementById('boss-hud').classList.add('hidden');
                    sound.playSTierFanfare();
                    game.player.screenShake = 0.45;
                    game.spawnChest(enemy.mesh.position.x, enemy.mesh.position.z, true, enemy.guaranteedDrop, true);
                    if (game.portal && game.portal.locked) {
                        game.portal.locked = false;
                        game.portal.railMat.color.setHex(0xa855f7);
                        game.portal.railMat.emissive.setHex(0x581c87);
                        game.portal.portalLight.color.setHex(0xa855f7);
                    }
                    game.showToast(`🏆 ${enemy.name} VANQUISHED! Boss Spoils Chest Spawned!`, 'text-pink-400');
                    game.updateHUD();
                    return;
                }

                if (Math.random() < 0.25) {
                    const pot = cloneItem('crimson_potion', game.floor);
                    game.addItemToSatchel(pot);
                }
                game.updateHUD();
            
}

export function spawnBossProjectile(game, boss, spreadAngle = 0) {
                const start = boss.mesh.position.clone().add(new THREE.Vector3(0, 2.0, 0));
                const toPlayer = new THREE.Vector3().subVectors(game.player.pos, start).normalize();
                const cos = Math.cos(spreadAngle), sin = Math.sin(spreadAngle);
                const dir = new THREE.Vector3(toPlayer.x * cos - toPlayer.z * sin, toPlayer.y, toPlayer.x * sin + toPlayer.z * cos).normalize();
                const mesh = new THREE.Mesh(new THREE.SphereGeometry(0.32, 10, 10), new THREE.MeshBasicMaterial({ color: boss.projColor }));
                mesh.position.copy(start).addScaledVector(dir, 1.3);
                game.levelGroup.add(mesh);
                game.enemyProjectiles.push({ mesh, vel: dir.multiplyScalar(boss.projSpeed), damage: Math.round(boss.damage * 0.75), life: 3.5, color: boss.projColor });
            
}

export function applyDamageToPlayer(game, rawDmg, dr) {
                let remaining = Math.max(2, Math.round(rawDmg * (1 - dr)));
                if (game.player.shield > 0) {
                    const absorbed = Math.min(game.player.shield, remaining);
                    game.player.shield -= absorbed;
                    remaining -= absorbed;
                }
                if (remaining > 0) game.player.hp = Math.max(0, game.player.hp - remaining);

                // Auto-use CHEESE WATER or MONSTER ENERGY when hurt
                if (game.player.hp > 0 && game.player.hp <= game.player.maxHp * 0.55) {
                    const healIdx = game.inventory.findIndex(i => i.slot === 'consumable' && i.id === 'crimson_potion');
                    const bigIdx = game.inventory.findIndex(i => i.slot === 'consumable' && i.id === 'ambrosia_elixir');
                    const pickIdx = (game.player.hp <= game.player.maxHp * 0.3 && bigIdx !== -1) ? bigIdx : (healIdx !== -1 ? healIdx : bigIdx);
                    if (pickIdx !== -1) {
                        const pot = game.inventory[pickIdx];
                        game.player.hp = Math.min(game.player.maxHp, game.player.hp + pot.heal);
                        game.player.healFlash = 1.0;
                        if ((pot.qty || 1) > 1) pot.qty -= 1;
                        else game.inventory.splice(pickIdx, 1);
                        sound.playPotion();
                        game.showToast(`Auto: ${pot.name} (+${pot.heal} HP)`, 'text-emerald-400');
                    }
                }

                if (game.player.hp <= 0 && game.revives > 0) {
                    game.revives--;
                    game.player.hp = game.player.maxHp;
                    game.player.shield = game.player.maxShield;
                    game.player.healFlash = 1.0;
                    sound.playSTierFanfare();
                    game.showToast('✨ SECOND LIFE ACTIVATED! Fully Restored!', 'text-amber-300');
                }
            
}
