export const BOSS_DEFINITIONS = {
    kieth: {
        id: 'kieth',
        title: 'Kieth the Master of the BROWN RIVER',
        subtitle: 'SOVEREIGN OF THE MURKY DEPTHS',
        hpBase: 535 * 3,
        damageBase: 25,
        speed: 2.55,
        radius: 1.4,
        scale: [1.68, 1.68, 1.68],
        projColor: 0x92400e,
        projSpeed: 15,
        volleyCount: 5,
        guaranteedDrop: 'scepter_brown_river',
        mesh: {
            type: 'kieth',
            skinColor: 0x6b705c,
            robeColor: 0x4a2c11,
            riverColor: 0x78350f,
            goldColor: 0xfbbf24,
            lightColor: 0xd97706,
            lightIntensity: 2.2,
            lightDistance: 16
        }
    },
    mark: {
        id: 'mark',
        title: 'Mark of Mold',
        subtitle: 'ARCH-MYCELIAL ABOMINATION',
        hpBase: 580 * 3,
        damageBase: 27,
        speed: 2.35,
        radius: 2.05,
        scale: [2.45, 2.15, 2.45],
        projColor: 0x22c55e,
        projSpeed: 14,
        volleyCount: 6,
        guaranteedDrop: 'mycelial_doom_cannon',
        mesh: {
            type: 'mark',
            moldColor: 0x15803d,
            capColor: 0x4ade80,
            emissiveColor: 0x166534,
            lightColor: 0x22c55e,
            lightIntensity: 2.4,
            lightDistance: 18
        }
    },
    barnabas: {
        id: 'barnabas',
        title: 'Mikael of Mick',
        subtitle: 'SCOURGE OF THE GILDED PYRE',
        hpBase: 500 * 3,
        damageBase: 28,
        speed: 3.35,
        radius: 1.35,
        scale: [1.55, 1.92, 1.55],
        projColor: 0xf97316,
        projSpeed: 18,
        volleyCount: 6,
        guaranteedDrop: 'lunaria_chalice',
        mesh: {
            type: 'barnabas',
            pyreColor: 0x9a3412,
            goldColor: 0xf97316,
            emissiveColor: 0x7c2d12,
            lightColor: 0xf97316,
            lightIntensity: 2.3,
            lightDistance: 16
        }
    },
    malakor: {
        id: 'malakor',
        title: 'Casadees Nuts',
        subtitle: 'WEAVER OF THE STARLESS ABYSS',
        hpBase: 555 * 3,
        damageBase: 26,
        speed: 2.75,
        radius: 1.5,
        scale: [1.85, 1.85, 1.85],
        projColor: 0xc084fc,
        projSpeed: 16,
        volleyCount: 8,
        guaranteedDrop: 'void_scythe',
        mesh: {
            type: 'malakor',
            voidColor: 0x3b0764,
            glowColor: 0xc084fc,
            lightColor: 0xa855f7,
            lightIntensity: 2.4,
            lightDistance: 16
        }
    }
};

export const BOSS_POOL = ['kieth', 'mark', 'barnabas', 'malakor'];

export function selectBoss(previousId, roll = Math.random()) {
    let chosen = BOSS_POOL[Math.floor(roll * BOSS_POOL.length)];
    if (previousId && chosen === previousId) {
        chosen = BOSS_POOL.find(id => id !== previousId);
    }
    return chosen;
}
