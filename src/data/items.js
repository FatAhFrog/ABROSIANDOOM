export const ITEM_TEMPLATES = [
            // --- WEAPONS ---
            { id: 'weak_pistol', name: 'Pea-Shooter Sidearm', slot: 'weapon', weaponType: 'pistol', rarity: 'common', icon: '🔫', damage: 22, cooldown: 0.44, range: 26, lightBonus: 0, color: 0x9ca3af, desc: 'A worn, weak dungeon pistol firing small lead pellets.' },
            { id: 'rusty_crowbar', name: 'Rusty Crowbar', slot: 'weapon', weaponType: 'melee', rarity: 'common', icon: '🪓', damage: 28, cooldown: 0.42, range: 3.6, lightBonus: 0, color: 0x71717a, desc: 'Bent iron prybar. Reliable for cracking open skulls.' },
            { id: 'miners_lantern_pick', name: 'Delver’s Lantern-Pick', slot: 'weapon', weaponType: 'melee', rarity: 'uncommon', icon: '⛏️', damage: 42, cooldown: 0.44, range: 3.9, lightBonus: 7, color: 0xfbbf24, desc: 'Heavy pickaxe fitted with a bright oil lamp.' },
            { id: 'flintlock_handcannon', name: 'Brass Handcannon', slot: 'weapon', weaponType: 'pistol', rarity: 'uncommon', icon: '🔫', damage: 50, cooldown: 0.46, range: 28, lightBonus: 2, color: 0xd97706, desc: 'Heavy-caliber revolver firing solid lead slugs.' },
            { id: 'gilded_halberd', name: 'Sun-Forged Halberd', slot: 'weapon', weaponType: 'melee', rarity: 'rare', icon: '⚔️', damage: 68, cooldown: 0.48, range: 4.4, lightBonus: 5, color: 0xf59e0b, desc: 'Long-reaching ceremonial polearm.' },
            { id: 'hellfire_blunderbuss', name: 'Hellfire Blunderbuss', slot: 'weapon', weaponType: 'shotgun', rarity: 'rare', icon: '💥', damage: 98, cooldown: 0.74, range: 16, lightBonus: 4, color: 0xef4444, desc: 'Devastating spread of searing iron shrapnel.' },
            { id: 'aether_repeater', name: 'Aether Arc-Rifle', slot: 'weapon', weaponType: 'energy', rarity: 'legendary', icon: '🔮', damage: 90, cooldown: 0.3, range: 32, lightBonus: 8, color: 0x38bdf8, desc: 'Rapid bolts of condensed arcane lightning.' },

            // --- ARMOR ---
            { id: 'leather_hood', name: 'Tanned Cowl', slot: 'head', rarity: 'common', icon: '🧢', armor: 8, speedBonus: 0.03, lightBonus: 0, color: 0x78350f, desc: 'Boiled leather hood offering light protection.' },
            { id: 'iron_sallet', name: 'Vanguard Iron Helm', slot: 'head', rarity: 'uncommon', icon: '🪖', armor: 18, speedBonus: 0, lightBonus: 3, color: 0x94a3b8, desc: 'Steel helmet with a brass brow lamp.' },
            { id: 'paladin_crown', name: 'Radiant Visor', slot: 'head', rarity: 'rare', icon: '👑', armor: 32, speedBonus: 0.05, lightBonus: 9, color: 0xf59e0b, desc: 'Gilded helm radiating warm light.' },
            { id: 'padded_jerkin', name: 'Quilted Gambeson', slot: 'chest', rarity: 'common', icon: '🧥', armor: 14, speedBonus: 0.02, lightBonus: 0, color: 0x52525b, desc: 'Thick stitched doublet.' },
            { id: 'chain_hauberk', name: 'Riveted Chainmail', slot: 'chest', rarity: 'uncommon', icon: '🛡️', armor: 28, speedBonus: -0.02, lightBonus: 0, color: 0x64748b, desc: 'Interlocking steel rings.' },
            { id: 'dragonscale_cuirass', name: 'Obsidian Plate Cuirass', slot: 'chest', rarity: 'legendary', icon: '🦺', armor: 52, speedBonus: 0.04, lightBonus: 4, color: 0x1e293b, desc: 'Masterwork breastplate quenched in brine.' },
            { id: 'worn_boots', name: 'Strider Boots', slot: 'boots', rarity: 'common', icon: '👢', armor: 6, speedBonus: 0.08, lightBonus: 0, color: 0x713f12, desc: 'Light leather boots for quick footwork.' },
            { id: 'hermes_greaves', name: 'Winged Sabatons', slot: 'boots', rarity: 'rare', icon: '🥾', armor: 22, speedBonus: 0.22, lightBonus: 2, color: 0x38bdf8, desc: 'Enchanted steel greaves boosting speed.' },

            // --- ARTIFACTS (Passive Regen & Magic Shield) ---
            { id: 'verdant_heart_seed', name: 'Verdant Heart-Seed', slot: 'artifact', rarity: 'uncommon', icon: '🌿', regen: 3, maxShield: 15, shieldRegen: 4, lightBonus: 4, color: 0x22c55e, desc: 'Pulses with vitality. Grants passive regen and a light magic shield.' },
            { id: 'aegis_mana_prism', name: 'Aegis Mana-Prism', slot: 'artifact', rarity: 'rare', icon: '🔷', regen: 1.5, maxShield: 55, shieldRegen: 10, lightBonus: 6, color: 0x38bdf8, desc: 'Crystalline prism maintaining a strong recharging Magic Shield.' },
            { id: 'lunaria_chalice', name: 'Chalice of Pale Moonlight', slot: 'artifact', rarity: 'legendary', icon: '🌙', regen: 5, maxShield: 45, shieldRegen: 10, lightBonus: 12, color: 0x93c5fd, desc: 'Radiates lunar light while restoring Vitality and Magic Shield.' },
            { id: 'heart_of_ambrosia', name: 'Sovereign Heart of Ambrosia', slot: 'artifact', rarity: 'S-Tier', icon: '💖', regen: 9, maxShield: 90, shieldRegen: 16, lightBonus: 14, color: 0xf43f5e, desc: 'Supreme relic conferring massive regeneration and arcane shielding.' },

            // --- CONSUMABLES ---
            { id: 'crimson_potion', name: 'CHEESE WATER', slot: 'consumable', rarity: 'common', icon: '🧪', heal: 45, color: 0xef4444, desc: 'Restores 45 HP. Auto-used.' },
            { id: 'ambrosia_elixir', name: 'MONSTER ENERGY', slot: 'consumable', rarity: 'rare', icon: '🏺', heal: 100, color: 0xfbbf24, desc: 'Restores 100 HP. Auto-used.' },

            // --- S-TIER & MYTHIC-S RELICS ---
            { id: 'scepter_brown_river', name: 'Scepter of the BROWN RIVER', slot: 'weapon', weaponType: 'energy', rarity: 'S-Tier', icon: '🌊', damage: 118, cooldown: 0.28, range: 32, lightBonus: 10, color: 0x78350f, desc: 'Kieth’s sovereign staff firing torrents of primordial brown sludge.' },
            { id: 'mycelial_doom_cannon', name: 'Mycelial Doom-Cannon', slot: 'weapon', weaponType: 'shotgun', rarity: 'S-Tier', icon: '🍄', damage: 165, cooldown: 0.65, range: 18, lightBonus: 12, color: 0x22c55e, desc: 'Grown from Mark of Mold’s core. Devastating spore spread.' },
            { id: 'void_scythe', name: 'Abyssal Scythe of Casadees', slot: 'weapon', weaponType: 'melee', rarity: 'S-Tier', icon: '⚰️', damage: 145, cooldown: 0.4, range: 5.0, lightBonus: 12, color: 0xc084fc, desc: 'Reaping blade forged in the starless void.' },
            { id: 'spore_crown_mark', name: 'Spore-Crown of Mark', slot: 'head', rarity: 'S-Tier', icon: '🦠', armor: 46, speedBonus: 0.12, lightBonus: 16, color: 0x4ade80, desc: 'Bioluminescent fungal diadem flooding dark halls with light.' },
            { id: 'aegis_brown_river', name: 'Mantle of the Silt Lord', slot: 'chest', rarity: 'S-Tier', icon: '👑', armor: 75, speedBonus: 0.08, lightBonus: 8, color: 0xb45309, desc: 'Impenetrable royal robes hardened in the Brown River.' },
            { id: 'boots_overlord', name: 'Treads of the Deep Trench', slot: 'boots', rarity: 'S-Tier', icon: '⚡', armor: 34, speedBonus: 0.34, lightBonus: 6, color: 0xfbbf24, desc: 'Relic sabatons granting unmatched dungeon agility.' },
            { id: 'excalibur_stone_blade', name: 'Sovereign Blade of the Stone', slot: 'weapon', weaponType: 'melee', rarity: 'Mythic-S', icon: '🗡️', damage: 215, cooldown: 0.38, range: 7.4, lightBonus: 18, color: 0x38bdf8, desc: 'Pulled from the ancient stone (1% chance). Possesses 2x normal melee range and 2x devastating damage.' }
        ];

        export const S_TIER_IDS = ['scepter_brown_river', 'mycelial_doom_cannon', 'void_scythe', 'spore_crown_mark', 'aegis_brown_river', 'boots_overlord', 'heart_of_ambrosia'];

        export function cloneItem(templateId, itemLevel = 1) {
            const tpl = ITEM_TEMPLATES.find(i => i.id === templateId);
            const lvl = Math.max(1, itemLevel);
            const scale = 1 + (lvl - 1) * 0.12;
            const out = { ...tpl, itemLevel: lvl, uid: Math.random().toString(36).substring(2, 9) };
            if (out.slot === 'consumable') out.qty = 1;
            if (out.damage) out.damage = Math.round(out.damage * scale);
            if (out.armor) out.armor = Math.round(out.armor * scale);
            if (out.maxShield) out.maxShield = Math.round(out.maxShield * scale);
            if (out.regen) out.regen = Math.round(out.regen * scale * 10) / 10;
            return out;
        }

        export function rollSTierItem(preferredId = null, itemLevel = 1) {
            if (preferredId && Math.random() < 0.55) return cloneItem(preferredId, itemLevel);
            return cloneItem(S_TIER_IDS[Math.floor(Math.random() * S_TIER_IDS.length)], itemLevel);
        }

        export function rollLootItem(floor, qualityLevel = 0, forceSlot = null) {
            const pool = ITEM_TEMPLATES.filter(i => i.rarity !== 'S-Tier' && i.rarity !== 'Mythic-S' && i.id !== 'rusty_crowbar' && (!forceSlot || i.slot === forceSlot));
            const roll = Math.random() + floor * 0.04 + qualityLevel * 0.09;
            let rarity = 'common';
            if (roll > 1.05) rarity = 'legendary';
            else if (roll > 0.72) rarity = 'rare';
            else if (roll > 0.38) rarity = 'uncommon';

            let candidates = pool.filter(i => i.rarity === rarity);
            if (candidates.length === 0) candidates = pool;
            const pick = candidates[Math.floor(Math.random() * candidates.length)];
            return cloneItem(pick.id, Math.max(1, floor + Math.floor(qualityLevel / 2)));
        }
