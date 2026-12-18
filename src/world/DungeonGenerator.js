export class DungeonGenerator {
            constructor(width, height, floor, biome = 'crypt') {
                this.width = width;
                this.height = height;
                this.floor = floor;
                this.biome = biome;
                this.isBossFloor = (floor % 3 === 0);
                this.grid = Array.from({ length: height }, () => Array(width).fill(0));
                this.discovered = Array.from({ length: height }, () => Array(width).fill(false));
                this.rooms = [];
            }

            generate() {
                if (this.isBossFloor) return this.generateBossArena();

                // Denser maps with smaller rooms
                const maxRooms = Math.min(18, 11 + Math.floor(this.floor * 0.8));
                const minSize = 4;
                const maxSize = 6;

                for (let attempt = 0; attempt < 150 && this.rooms.length < maxRooms; attempt++) {
                    const w = minSize + Math.floor(Math.random() * (maxSize - minSize + 1));
                    const h = minSize + Math.floor(Math.random() * (maxSize - minSize + 1));
                    const x = 2 + Math.floor(Math.random() * (this.width - w - 4));
                    const y = 2 + Math.floor(Math.random() * (this.height - h - 4));
                    const newRoom = { x, y, w, h, cx: Math.floor(x + w / 2), cy: Math.floor(y + h / 2) };

                    const overlaps = this.rooms.some(r =>
                        newRoom.x - 1 < r.x + r.w && newRoom.x + newRoom.w + 1 > r.x &&
                        newRoom.y - 1 < r.y + r.h && newRoom.y + newRoom.h + 1 > r.y
                    );
                    if (!overlaps) {
                        this.carveRoom(newRoom);
                        if (this.rooms.length > 0) {
                            const prev = this.rooms[this.rooms.length - 1];
                            this.carveCorridor(prev.cx, prev.cy, newRoom.cx, newRoom.cy);
                        }
                        this.rooms.push(newRoom);
                    }
                }

                if (this.rooms.length < 2) {
                    const r1 = { x: 3, y: 3, w: 5, h: 5, cx: 5, cy: 5 };
                    const r2 = { x: this.width - 9, y: this.height - 9, w: 5, h: 5, cx: this.width - 7, cy: this.height - 7 };
                    this.carveRoom(r1); this.carveRoom(r2);
                    this.carveCorridor(r1.cx, r1.cy, r2.cx, r2.cy);
                    this.rooms = [r1, r2];
                }

                return { grid: this.grid, discovered: this.discovered, rooms: this.rooms, width: this.width, height: this.height, isBossFloor: false, biome: this.biome };
            }

            generateBossArena() {
                const entryRoom = { x: 2, y: Math.floor(this.height / 2) - 3, w: 5, h: 6, cx: 4, cy: Math.floor(this.height / 2) };
                this.carveRoom(entryRoom);
                this.rooms.push(entryRoom);

                const arenaW = 15;
                const arenaH = 15;
                const arenaX = 10;
                const arenaY = Math.floor(this.height / 2) - Math.floor(arenaH / 2);
                const bossRoom = { x: arenaX, y: arenaY, w: arenaW, h: arenaH, cx: arenaX + 7, cy: arenaY + 7, isBossRoom: true };
                this.carveRoom(bossRoom);

                for (let dy = -1; dy <= 1; dy++) {
                    this.carveCorridor(entryRoom.cx, entryRoom.cy + dy, bossRoom.x + 1, bossRoom.cy + dy);
                }

                const pillars = [
                    [arenaX + 4, arenaY + 4], [arenaX + arenaW - 5, arenaY + 4],
                    [arenaX + 4, arenaY + arenaH - 5], [arenaX + arenaW - 5, arenaY + arenaH - 5]
                ];
                for (const [px, py] of pillars) this.grid[py][px] = 0;

                this.rooms.push(bossRoom);
                return { grid: this.grid, discovered: this.discovered, rooms: this.rooms, width: this.width, height: this.height, isBossFloor: true, biome: 'crypt' };
            }

            carveRoom(room) {
                for (let y = room.y; y < room.y + room.h; y++) {
                    for (let x = room.x; x < room.x + room.w; x++) {
                        if (y > 0 && y < this.height - 1 && x > 0 && x < this.width - 1) this.grid[y][x] = 1;
                    }
                }
            }
            carveCorridor(x1, y1, x2, y2) {
                let x = x1, y = y1;
                while (x !== x2) {
                    if (y > 0 && y < this.height - 1 && x > 0 && x < this.width - 1) this.grid[y][x] = 1;
                    x += x < x2 ? 1 : -1;
                }
                while (y !== y2) {
                    if (y > 0 && y < this.height - 1 && x > 0 && x < this.width - 1) this.grid[y][x] = 1;
                    y += y < y2 ? 1 : -1;
                }
            }
        }

        // ============================================================================
        // 6. MAIN 3D GAME ENGINE
        // ============================================================================
