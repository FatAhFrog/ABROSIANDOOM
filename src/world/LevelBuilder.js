import { TILE_SIZE } from '../constants.js';
import { DungeonGenerator } from './DungeonGenerator.js';
import { TextureGenerator } from '../engine/TextureGenerator.js';
import { sound } from '../engine/SoundEngine.js';

export function buildFloor(game, floorNum) {
                while (game.levelGroup.children.length > 0) game.levelGroup.remove(game.levelGroup.children[0]);

                game.enemies = [];
                game.chests = [];
                game.shrines = [];
                game.swordsInStone = [];
                game.terminals = [];
                game.telegraphs = [];
                game.platforms = [];
                game.projectiles = [];
                game.enemyProjectiles = [];
                game.particles = [];
                game.portal = null;
                game.activeBoss = null;
                game.isHordeFloor = false;
                game.hordeRemainingToSpawn = 0;
                game.hordeArenaRoom = null;
                document.getElementById('boss-hud').classList.add('hidden');

                const isBossFloor = (floorNum % 3 === 0);
                let biome = 'crypt';
                if (!isBossFloor) {
                    const bRoll = Math.random();
                    if (bRoll < 0.28) biome = 'garden';
                    else if (bRoll < 0.56) biome = 'mars';
                    else if (bRoll < 0.80) biome = 'moon';
                    else biome = 'crypt';
                }
                const isGarden = (biome === 'garden');
                const isMars = (biome === 'mars');
                const isMoon = (biome === 'moon');
                const isOutdoor = isGarden || isMars || isMoon;

                const mapDim = isBossFloor ? 32 : Math.min(42, 30 + Math.floor(floorNum * 1.1));
                const gen = new DungeonGenerator(mapDim, mapDim, floorNum, biome);
                game.dungeon = gen.generate();

                // Atmosphere & Lighting per Biome
                if (isGarden) {
                    game.scene.background = new THREE.Color(0x04070d);
                    game.scene.fog = new THREE.FogExp2(0x04070d, 0.056);
                    game.ambientLight.color.setHex(0x162038);
                    game.ambientLight.intensity = 0.34;
                } else if (isMars) {
                    game.scene.background = new THREE.Color(0x2d1208);
                    game.scene.fog = new THREE.FogExp2(0x3f1808, 0.072);
                    game.ambientLight.color.setHex(0x7c2d12);
                    game.ambientLight.intensity = 0.28;
                } else if (isMoon) {
                    game.scene.background = new THREE.Color(0x03050a);
                    game.scene.fog = new THREE.FogExp2(0x03050a, 0.064);
                    game.ambientLight.color.setHex(0x1e293b);
                    game.ambientLight.intensity = 0.24;
                } else {
                    game.scene.background = new THREE.Color(0x070609);
                    game.scene.fog = new THREE.FogExp2(0x070609, 0.048);
                    game.ambientLight.color.setHex(0x2a2533);
                    game.ambientLight.intensity = 0.55;
                }

                const wallHeight = isBossFloor ? 16.0 : (isOutdoor ? 5.2 : 4.2);
                const wallGeo = new THREE.BoxGeometry(TILE_SIZE, wallHeight, TILE_SIZE);
                const baseWallTex = isGarden ? game.hedgeTex : isMars ? game.marsWallTex : isMoon ? game.moonWallTex : game.wallTex;
                const wallTexClone = baseWallTex.clone();
                wallTexClone.repeat.set(1, isBossFloor ? 4 : 1);
                wallTexClone.needsUpdate = true;

                const wallMat = new THREE.MeshStandardMaterial({ map: wallTexClone, roughness: 0.9 });
                const floorGeo = new THREE.PlaneGeometry(TILE_SIZE, TILE_SIZE);
                const floorMat = new THREE.MeshStandardMaterial({
                    map: isGarden ? game.gardenFloorTex : isMars ? game.marsFloorTex : isMoon ? game.moonFloorTex : game.floorTex,
                    roughness: 0.92
                });
                const ceilMat = new THREE.MeshStandardMaterial({ color: 0x110f14, roughness: 1.0 });

                for (let y = 0; y < game.dungeon.height; y++) {
                    for (let x = 0; x < game.dungeon.width; x++) {
                        const wx = x * TILE_SIZE, wz = y * TILE_SIZE;
                        if (game.dungeon.grid[y][x] === 0) {
                            const wall = new THREE.Mesh(wallGeo, wallMat);
                            wall.position.set(wx, wallHeight / 2, wz);
                            game.levelGroup.add(wall);
                        } else {
                            const fl = new THREE.Mesh(floorGeo, floorMat);
                            fl.rotation.x = -Math.PI / 2;
                            fl.position.set(wx, 0, wz);
                            game.levelGroup.add(fl);
                            if (!isOutdoor) {
                                const ceil = new THREE.Mesh(floorGeo, ceilMat);
                                ceil.rotation.x = Math.PI / 2;
                                ceil.position.set(wx, wallHeight, wz);
                                game.levelGroup.add(ceil);
                            }
                        }
                    }
                }

                const midX = (game.dungeon.width * TILE_SIZE) * 0.5;
                const midZ = (game.dungeon.height * TILE_SIZE) * 0.5;

                // Lower Moon far outside on the horizon + distant dark tree silhouettes
                if (isGarden) {
                    const moonGroup = new THREE.Group();
                    moonGroup.add(
                        new THREE.Mesh(new THREE.SphereGeometry(12, 20, 20), new THREE.MeshBasicMaterial({ color: 0x93c5fd, fog: false })),
                        new THREE.Mesh(new THREE.SphereGeometry(16, 20, 20), new THREE.MeshBasicMaterial({ color: 0x3b82f6, transparent: true, opacity: 0.14, fog: false }))
                    );
                    moonGroup.position.set(midX + 115, 22, midZ - 145);
                    game.levelGroup.add(moonGroup);
                    const dl = new THREE.DirectionalLight(0x475569, 0.24);
                    dl.position.copy(moonGroup.position);
                    game.levelGroup.add(dl);

                    // Distant horizon tree ring (garden arches removed)
                    const treeMat = new THREE.MeshBasicMaterial({ color: 0x09140b, fog: true });
                    for (let i = 0; i < 24; i++) {
                        const a = (i / 24) * Math.PI * 2;
                        const dist = 78 + (i % 3) * 8;
                        const tree = new THREE.Mesh(new THREE.ConeGeometry(4.5, 16 + (i % 4) * 3, 6), treeMat);
                        tree.position.set(midX + Math.cos(a) * dist, 8, midZ + Math.sin(a) * dist);
                        game.levelGroup.add(tree);
                    }
                }

                // Mars Orange Sun far outside on the horizon obscured by sandstorm
                if (isMars) {
                    const sunDisc = new THREE.Mesh(
                        new THREE.SphereGeometry(14, 20, 20),
                        new THREE.MeshBasicMaterial({ color: 0xea580c, transparent: true, opacity: 0.78, fog: false })
                    );
                    sunDisc.position.set(midX - 125, 28, midZ - 150);
                    game.levelGroup.add(sunDisc);
                }

                // Moon Biome: Sun eclipsed by Earth far outside on the horizon
                if (isMoon) {
                    const eclipseGroup = new THREE.Group();
                    const sunCorona = new THREE.Mesh(new THREE.SphereGeometry(13.5, 20, 20), new THREE.MeshBasicMaterial({ color: 0xfef08a, fog: false }));
                    const earthOccluder = new THREE.Mesh(new THREE.SphereGeometry(12.8, 20, 20), new THREE.MeshBasicMaterial({ color: 0x0f172a, fog: false }));
                    earthOccluder.position.set(0.0, -0.2, 2.6);
                    eclipseGroup.add(sunCorona, earthOccluder);
                    eclipseGroup.position.set(midX + 120, 30, midZ - 155);
                    game.levelGroup.add(eclipseGroup);
                }

                const startRoom = game.dungeon.rooms[0];
                game.player.pos.set(startRoom.cx * TILE_SIZE, 1.7, startRoom.cy * TILE_SIZE);
                game.player.yaw = isBossFloor ? -Math.PI / 2 : 0;
                game.player.pitch = 0;

                const endRoom = game.dungeon.rooms[game.dungeon.rooms.length - 1];

                if (isBossFloor) {
                    game.spawnChest((startRoom.x + 1.5) * TILE_SIZE, (startRoom.y + 1.5) * TILE_SIZE);
                    const corners = [
                        [endRoom.x + 1, endRoom.y + 1], [endRoom.x + endRoom.w - 2, endRoom.y + 1],
                        [endRoom.x + 1, endRoom.y + endRoom.h - 2], [endRoom.x + endRoom.w - 2, endRoom.y + endRoom.h - 2]
                    ];
                    for (const [bx, by] of corners) {
                        const torch = new THREE.PointLight(0xf59e0b, 1.6, 24, 1.4);
                        torch.position.set(bx * TILE_SIZE, 6.0, by * TILE_SIZE);
                        game.levelGroup.add(torch);
                    }

                    // Parkour elevated stone platforms inside the Boss Arena
                    const platCoords = [
                        [endRoom.cx - 3.5, endRoom.cy - 3.5, 1.1],
                        [endRoom.cx + 3.5, endRoom.cy - 3.5, 1.4],
                        [endRoom.cx - 3.5, endRoom.cy + 3.5, 1.4],
                        [endRoom.cx + 3.5, endRoom.cy + 3.5, 1.1],
                        [endRoom.cx, endRoom.cy - 4.5, 1.75]
                    ];
                    const platMat = new THREE.MeshStandardMaterial({ color: 0x3f3f46, roughness: 0.75 });
                    const edgeMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8 });
                    for (const [px, pz, py] of platCoords) {
                        const wx = px * TILE_SIZE, wz = pz * TILE_SIZE, w = 3.2, d = 3.2;
                        const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, py, d), platMat);
                        mesh.position.set(wx, py / 2, wz);
                        const trim = new THREE.Mesh(new THREE.BoxGeometry(w + 0.08, 0.08, d + 0.08), edgeMat);
                        trim.position.set(wx, py, wz);
                        game.levelGroup.add(mesh, trim);
                        game.platforms.push({ x: wx, z: wz, hw: w / 2, hd: d / 2, topY: py });
                    }

                    game.spawnBoss((endRoom.cx + 2) * TILE_SIZE, endRoom.cy * TILE_SIZE, floorNum);

                    // Fire Orbital Cannon if queued from a Terminal
                    if (game.cannonQueued && game.activeBoss) {
                        game.cannonQueued = false;
                        const cannonDmg = Math.max(120, Math.round(120 + game.runPoints * 55));
                        sound.playBossRoar();
                        game.player.screenShake = 0.6;
                        game.damageEnemy(game.activeBoss, cannonDmg);
                        if (game.activeBoss) {
                        }
                        game.showToast(`🛰️ ORBITAL CANNON STRIKE! Dealt ${cannonDmg} DMG to the Boss!`, 'text-cyan-300');
                    }

                    game.spawnPortal((endRoom.x + endRoom.w - 2) * TILE_SIZE, endRoom.cy * TILE_SIZE, true);
                    game.revealFogAroundPlayer();
                    if (game.activeBoss) game.showToast(`⚠️ BOSS FLOOR ${floorNum}: ${game.activeBoss.name}!`, 'text-rose-400');
                    return;
                }

                game.spawnPortal(endRoom.cx * TILE_SIZE, endRoom.cy * TILE_SIZE, false);

                const spawnMult = 1 + game.meta.spawnLevel * 0.22;
                const extraChestChance = game.meta.difficultyLevel * 0.03;

                for (let i = 1; i < game.dungeon.rooms.length; i++) {
                    const room = game.dungeon.rooms[i];
                    if (!isOutdoor && i % 2 === 1) {
                        const torch = new THREE.PointLight(0xf59e0b, 1.1, 15, 1.6);
                        torch.position.set(room.cx * TILE_SIZE, 3.1, room.cy * TILE_SIZE);
                        game.levelGroup.add(torch);
                    }

                    const cx = (room.x + 1.5 + Math.random() * Math.max(0.5, room.w - 3)) * TILE_SIZE;
                    const cz = (room.y + 1.5 + Math.random() * Math.max(0.5, room.h - 3)) * TILE_SIZE;
                    const exitDist = Math.hypot(cx - endRoom.cx * TILE_SIZE, cz - endRoom.cy * TILE_SIZE);
                    if (exitDist > 5.0) {
                        const poiRoll = Math.random();
                        if (poiRoll < 0.015) game.spawnSwordInStone(cx, cz);
                        else if (poiRoll < 0.045) game.spawnShrine(cx, cz, 'revive');
                        else if (poiRoll < 0.14) game.spawnTerminal(cx, cz);
                        else if (poiRoll < 0.26) game.spawnShrine(cx, cz, 'maxhp');
                        else if (poiRoll < 0.36) game.spawnShrine(cx, cz, 'points');
                        else if (Math.random() < (0.65 + extraChestChance) || i === game.dungeon.rooms.length - 1) game.spawnChest(cx, cz);
                    }

                    // Spawn Ambrosious Individuals in each room
                    const enemyCount = Math.max(1, Math.round((2 + Math.floor(Math.random() * 2) + Math.floor(floorNum / 2)) * spawnMult));
                    for (let e = 0; e < enemyCount; e++) {
                        const ex = (room.x + 1.2 + Math.random() * Math.max(0.5, room.w - 2.4)) * TILE_SIZE;
                        const ez = (room.y + 1.2 + Math.random() * Math.max(0.5, room.h - 2.4)) * TILE_SIZE;
                        game.spawnEnemy(ex, ez, floorNum);
                    }
                }

                game.revealFogAroundPlayer();
                const biomeTitle = isGarden
                    ? `🌙 Moonlit Walled Garden — Floor ${floorNum}`
                    : isMars
                        ? `🏜️ Mars Sandstorm — Floor ${floorNum}`
                        : isMoon
                            ? `🌑 Eclipsed Moon — Floor ${floorNum}`
                            : `Descended to Floor ${floorNum}`;
                game.showToast(biomeTitle, isGarden ? 'text-sky-300' : isMars ? 'text-orange-400' : isMoon ? 'text-slate-200' : 'text-amber-300');
            
}

export function isWallAt(game, wx, wz) {
                if (!game.dungeon) return true;
                const gx = Math.round(wx / TILE_SIZE);
                const gy = Math.round(wz / TILE_SIZE);
                if (gx < 0 || gy < 0 || gx >= game.dungeon.width || gy >= game.dungeon.height) return true;
                return game.dungeon.grid[gy][gx] === 0;
            
}

export function moveWithWallCollision(game, pos, dx, dz, radius) {
                if (!game.collidesAt(pos.x + dx, pos.z, radius)) pos.x += dx;
                if (!game.collidesAt(pos.x, pos.z + dz, radius)) pos.z += dz;
            
}

export function collidesAt(game, wx, wz, r) {
                return game.isWallAt(wx - r, wz - r) || game.isWallAt(wx + r, wz - r) || game.isWallAt(wx - r, wz + r) || game.isWallAt(wx + r, wz + r);
            
}

export function revealFogAroundPlayer(game) {
                if (!game.dungeon) return;
                const px = Math.round(game.player.pos.x / TILE_SIZE);
                const py = Math.round(game.player.pos.z / TILE_SIZE);
                for (let dy = -4; dy <= 4; dy++) {
                    for (let dx = -4; dx <= 4; dx++) {
                        const nx = px + dx, ny = py + dy;
                        if (ny >= 0 && ny < game.dungeon.height && nx >= 0 && nx < game.dungeon.width) game.dungeon.discovered[ny][nx] = true;
                    }
                }
            
}
