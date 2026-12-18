import { TILE_SIZE } from '../constants.js';

export function renderMinimap(game) {
                if (!game.dungeon) return;
                const canvas = document.getElementById('minimap-canvas');
                const ctx = canvas.getContext('2d');
                ctx.fillStyle = '#09090b';
                ctx.fillRect(0, 0, canvas.width, canvas.height);
                const cellW = canvas.width / game.dungeon.width;
                const cellH = canvas.height / game.dungeon.height;

                for (let y = 0; y < game.dungeon.height; y++) {
                    for (let x = 0; x < game.dungeon.width; x++) {
                        if (!game.dungeon.discovered[y][x]) continue;
                        ctx.fillStyle = game.dungeon.grid[y][x] === 1 ? '#3f3f46' : '#18181b';
                        ctx.fillRect(x * cellW, y * cellH, Math.ceil(cellW), Math.ceil(cellH));
                    }
                }
                for (const chest of game.chests) {
                    if (chest.opened) continue;
                    const gx = Math.round(chest.mesh.position.x / TILE_SIZE);
                    const gy = Math.round(chest.mesh.position.z / TILE_SIZE);
                    if (game.dungeon.discovered[gy] && game.dungeon.discovered[gy][gx]) {
                        ctx.fillStyle = chest.isSTier ? '#ec4899' : '#fbbf24';
                        ctx.beginPath(); ctx.arc((gx + 0.5) * cellW, (gy + 0.5) * cellH, 2.6, 0, Math.PI * 2); ctx.fill();
                    }
                }
                for (const sh of game.shrines) {
                    if (sh.used) continue;
                    const gx = Math.round(sh.mesh.position.x / TILE_SIZE);
                    const gy = Math.round(sh.mesh.position.z / TILE_SIZE);
                    if (game.dungeon.discovered[gy] && game.dungeon.discovered[gy][gx]) {
                        ctx.fillStyle = sh.type === 'revive' ? '#fde047' : '#4ade80';
                        ctx.beginPath(); ctx.arc((gx + 0.5) * cellW, (gy + 0.5) * cellH, 2.8, 0, Math.PI * 2); ctx.fill();
                    }
                }
                for (const sw of game.swordsInStone) {
                    if (sw.tried) continue;
                    const gx = Math.round(sw.mesh.position.x / TILE_SIZE);
                    const gy = Math.round(sw.mesh.position.z / TILE_SIZE);
                    if (game.dungeon.discovered[gy] && game.dungeon.discovered[gy][gx]) {
                        ctx.fillStyle = '#38bdf8';
                        ctx.beginPath(); ctx.arc((gx + 0.5) * cellW, (gy + 0.5) * cellH, 3.0, 0, Math.PI * 2); ctx.fill();
                    }
                }
                for (const term of game.terminals) {
                    if (term.used) continue;
                    const gx = Math.round(term.mesh.position.x / TILE_SIZE);
                    const gy = Math.round(term.mesh.position.z / TILE_SIZE);
                    if (game.dungeon.discovered[gy] && game.dungeon.discovered[gy][gx]) {
                        ctx.fillStyle = '#22d3ee';
                        ctx.fillRect((gx + 0.25) * cellW, (gy + 0.25) * cellH, 4, 4);
                    }
                }
                if (game.portal) {
                    const px = Math.round(game.portal.mesh.position.x / TILE_SIZE);
                    const py = Math.round(game.portal.mesh.position.z / TILE_SIZE);
                    if (game.dungeon.discovered[py] && game.dungeon.discovered[py][px]) {
                        ctx.fillStyle = game.portal.locked ? '#ef4444' : '#a855f7';
                        ctx.beginPath(); ctx.arc((px + 0.5) * cellW, (py + 0.5) * cellH, 3.2, 0, Math.PI * 2); ctx.fill();
                    }
                }
                const plX = (game.player.pos.x / TILE_SIZE + 0.5) * cellW;
                const plY = (game.player.pos.z / TILE_SIZE + 0.5) * cellH;
                ctx.fillStyle = '#22c55e';
                ctx.beginPath(); ctx.arc(plX, plY, 3, 0, Math.PI * 2); ctx.fill();
                ctx.strokeStyle = '#86efac'; ctx.lineWidth = 1.5;
                ctx.beginPath(); ctx.moveTo(plX, plY);
                ctx.lineTo(plX - Math.sin(game.player.yaw) * 7, plY - Math.cos(game.player.yaw) * 7); ctx.stroke();
            
}
