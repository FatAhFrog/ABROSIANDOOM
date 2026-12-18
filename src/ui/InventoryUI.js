import { sound } from '../engine/SoundEngine.js';
import { ItemModelFactory } from '../engine/ItemModelFactory.js';

export function addItemToSatchel(game, item, isSTier = false) {
                if (item.slot === 'consumable') {
                    const existing = game.inventory.find(i => i.id === item.id);
                    if (existing) {
                        existing.qty = (existing.qty || 1) + (item.qty || 1);
                        game.showToast(`+1 ${item.name} (x${existing.qty})`, 'text-emerald-300');
                        if (game.isInventoryOpen) game.renderInventory();
                        return;
                    }
                }
                if (game.inventory.length >= 20) {
                    game.showToast(`Satchel full! Left ${item.name} behind.`, 'text-red-400');
                    return;
                }
                game.inventory.push(item);
                if (isSTier || item.rarity === 'S-Tier' || item.rarity === 'Mythic-S') {
                    game.showToast(`✨ [${item.rarity}] ${item.name}!`, item.rarity === 'Mythic-S' ? 'text-cyan-300' : 'text-pink-400');
                } else {
                    game.showToast(`Found: [${item.itemLevel || 1}] ${item.name}`, 'text-amber-300');
                }
                if (game.isInventoryOpen) game.renderInventory();
            
}

export function toggleInventory(game, forceState = null) {
                game.isInventoryOpen = forceState !== null ? forceState : !game.isInventoryOpen;
                const modal = document.getElementById('inventory-modal');
                if (game.isInventoryOpen) {
                    if (document.pointerLockElement === game.canvas) document.exitPointerLock();
                    document.getElementById('pause-overlay').classList.add('hidden');
                    modal.classList.remove('hidden');
                    game.renderInventory();
                } else {
                    modal.classList.add('hidden');
                    if (game.isPlaying && !game.isGameOver) game.lockPointer();
                }
            
}

export function quickSwapWeapon(game, weaponIndex) {
                const weapons = game.inventory.filter(i => i.slot === 'weapon');
                if (weaponIndex >= 0 && weaponIndex < weapons.length) {
                    const invIdx = game.inventory.indexOf(weapons[weaponIndex]);
                    if (invIdx !== -1) game.useOrEquipInventoryItem(invIdx);
                }
            
}

export function useOrEquipInventoryItem(game, index) {
                const item = game.inventory[index];
                if (!item) return;
                if (item.slot === 'consumable') {
                    if (game.player.hp >= game.player.maxHp) { game.showToast('Vitality is already full!', 'text-zinc-300'); return; }
                    game.player.hp = Math.min(game.player.maxHp, game.player.hp + item.heal);
                    game.player.healFlash = 1.0;
                    if ((item.qty || 1) > 1) {
                        item.qty -= 1;
                    } else {
                        game.inventory.splice(index, 1);
                    }
                    sound.playPotion();
                    game.showToast(`Used ${item.name} (+${item.heal} HP)`, 'text-emerald-400');
                } else {
                    const prev = game.equipped[item.slot];
                    game.equipped[item.slot] = item;
                    game.inventory.splice(index, 1);
                    if (prev) game.inventory.push(prev);
                    sound.playEquip();
                    if (item.slot === 'weapon') game.rebuildViewmodel();
                }
                const st = game.getStats();
                game.player.maxShield = st.maxShield;
                game.player.shield = Math.min(game.player.shield, st.maxShield);
                game.updateHUD();
                if (game.isInventoryOpen) game.renderInventory();
            
}

export function unequipSlot(game, slot) {
                const item = game.equipped[slot];
                if (!item) return;
                if (slot === 'weapon') { game.showToast('Cannot unequip your active weapon!', 'text-zinc-400'); return; }
                if (game.inventory.length >= 20) { game.showToast('Satchel is full!', 'text-red-400'); return; }
                game.inventory.push(item);
                game.equipped[slot] = null;
                sound.playEquip();
                const st = game.getStats();
                game.player.maxShield = st.maxShield;
                game.player.shield = Math.min(game.player.shield, st.maxShield);
                game.updateHUD();
                game.renderInventory();
            
}

export function discardInventoryItem(game, index) {
                const item = game.inventory[index];
                if (!item) return;
                game.inventory.splice(index, 1);
                sound.playEquip();
                game.showToast(`Discarded ${item.name}`, 'text-zinc-300');
                game.renderInventory();
            
}

export function renderInventory(game) {
                const stats = game.getStats();
                document.getElementById('inv-stat-hp').textContent = `${Math.ceil(game.player.hp)} / ${game.player.maxHp}`;
                document.getElementById('inv-stat-shield').textContent = `${Math.ceil(game.player.shield)} / ${stats.maxShield}`;
                document.getElementById('inv-stat-regen').textContent = `${stats.regen} HP/s`;
                document.getElementById('inv-stat-dmg').textContent = `${stats.damage}`;
                document.getElementById('inv-stat-armor').textContent = `${stats.armor} (${Math.round(stats.dr * 100)}% DR)`;
                document.getElementById('inv-stat-speed').textContent = `${Math.round(stats.speedMult * 100)}%`;
                document.getElementById('inv-stat-light').textContent = stats.lightRadius > 26 ? 'Radiant' : stats.lightRadius > 20 ? 'Enhanced' : 'Standard';
                document.getElementById('inv-count').textContent = `${game.inventory.length}`;

                const slotsContainer = document.getElementById('equipped-slots-container');
                slotsContainer.innerHTML = '';
                const slotDefs = [
                    { key: 'weapon', label: 'Weapon' },
                    { key: 'head', label: 'Head' },
                    { key: 'chest', label: 'Chest' },
                    { key: 'boots', label: 'Boots' },
                    { key: 'artifact', label: 'Artifact' }
                ];

                for (const s of slotDefs) {
                    const eq = game.equipped[s.key];
                    const card = document.createElement('div');
                    card.className = `p-2 rounded-xl border bg-zinc-900/90 flex flex-col justify-between min-h-[72px] overflow-hidden transition ${eq ? `rarity-${eq.rarity} cursor-pointer hover:brightness-110` : 'border-zinc-800 text-zinc-500'}`;
                    if (eq) {
                        const iconUrl = ItemModelFactory.renderIconDataURL(eq);
                        card.draggable = true;
                        card.innerHTML = `
                            <div class="flex justify-between items-center text-[9px] uppercase font-bold opacity-85 leading-tight">
                                <span class="truncate">${s.label}</span>
                                <span class="opacity-75">${eq.itemLevel || 1}</span>
                            </div>
                            <div class="flex items-center justify-center mt-1">
                                <img src="${iconUrl}" alt="${eq.name}" class="w-10 h-10 object-contain shrink-0 pointer-events-none" />
                            </div>
                        `;
                        card.addEventListener('dragstart', () => { game.draggedEquipSlot = s.key; game.draggedInvIndex = null; });
                        card.addEventListener('mouseenter', () => game.inspectItem(eq));
                        card.addEventListener('click', () => game.unequipSlot(s.key));
                    } else {
                        card.innerHTML = `<span class="text-[9px] uppercase font-bold truncate">${s.label}</span><span class="text-[10px] opacity-40">-</span>`;
                    }
                    card.addEventListener('dragover', (e) => e.preventDefault());
                    card.addEventListener('drop', (e) => {
                        e.preventDefault();
                        if (game.draggedInvIndex !== null) {
                            const draggedItem = game.inventory[game.draggedInvIndex];
                            if (draggedItem && draggedItem.slot === s.key) game.useOrEquipInventoryItem(game.draggedInvIndex);
                            game.draggedInvIndex = null;
                        }
                    });
                    slotsContainer.appendChild(card);
                }

                const grid = document.getElementById('backpack-grid');
                grid.innerHTML = '';
                grid.ondragover = (e) => e.preventDefault();
                grid.ondrop = (e) => {
                    e.preventDefault();
                    if (game.draggedEquipSlot) {
                        game.unequipSlot(game.draggedEquipSlot);
                        game.draggedEquipSlot = null;
                    }
                };
                game.inventory.forEach((item, idx) => {
                    const iconUrl = ItemModelFactory.renderIconDataURL(item);
                    const cell = document.createElement('div');
                    cell.draggable = true;
                    cell.className = `relative p-2 rounded-xl border bg-zinc-900/90 hover:bg-zinc-800 flex flex-col items-center justify-center gap-1 transition cursor-pointer rarity-${item.rarity}`;
                    const badgeText = item.slot === 'consumable' ? `x${item.qty || 1}` : `${item.itemLevel || 1}`;
                    cell.innerHTML = `
                        <span class="absolute top-1 left-1.5 text-[9px] font-mono font-bold text-zinc-300 bg-zinc-950/80 px-1 rounded">${badgeText}</span>
                        <button type="button" title="Drop" class="btn-discard absolute top-1 right-1 w-5 h-5 rounded bg-zinc-950/85 hover:bg-red-700 text-zinc-400 hover:text-white text-[10px] flex items-center justify-center transition">🗑️</button>
                        <img src="${iconUrl}" alt="${item.name}" class="w-12 h-12 object-contain my-1.5 pointer-events-none" />
                    `;
                    cell.addEventListener('dragstart', () => { game.draggedInvIndex = idx; game.draggedEquipSlot = null; });
                    cell.addEventListener('dragover', (e) => e.preventDefault());
                    cell.addEventListener('drop', (e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        if (game.draggedInvIndex !== null && game.draggedInvIndex !== idx) {
                            const temp = game.inventory[game.draggedInvIndex];
                            game.inventory[game.draggedInvIndex] = game.inventory[idx];
                            game.inventory[idx] = temp;
                            game.draggedInvIndex = null;
                            game.renderInventory();
                        }
                    });
                    cell.addEventListener('mouseenter', () => game.inspectItem(item));
                    cell.addEventListener('click', (e) => {
                        if (e.target.closest('.btn-discard')) {
                            e.stopPropagation();
                            game.discardInventoryItem(idx);
                            return;
                        }
                        game.useOrEquipInventoryItem(idx);
                    });
                    grid.appendChild(cell);
                });
            
}

export function inspectItem(game, item) {
                const box = document.getElementById('item-inspector');
                const parts = item.slot === 'consumable' ? [`x${item.qty || 1}`] : [`${item.itemLevel || 1}`];
                if (item.damage) parts.push(`DMG ${item.damage}`);
                if (item.armor) parts.push(`ARM +${item.armor}`);
                if (item.maxShield) parts.push(`SHD +${item.maxShield}`);
                if (item.regen) parts.push(`REG +${item.regen}`);
                if (item.speedBonus) parts.push(`SPD ${item.speedBonus > 0 ? '+' : ''}${Math.round(item.speedBonus * 100)}%`);
                if (item.lightBonus) parts.push(`LGT +${item.lightBonus}`);
                if (item.heal) parts.push(`HP +${item.heal}`);
                box.innerHTML = `
                    <div class="flex items-center justify-between mb-1.5">
                        <span class="font-bold text-sm text-amber-300">${item.name}</span>
                        <span class="text-[10px] uppercase px-2 py-0.5 rounded border rarity-${item.rarity}">${item.rarity}</span>
                    </div>
                    <div class="text-[11px] font-semibold text-sky-300">${parts.join(' • ')}</div>
                `;
            
}
