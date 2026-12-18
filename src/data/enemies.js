export const ENEMY_VARIANTS = {
    classic: {
        id: 'classic',
        name: 'Ambrosious Individual',
        coatColor: 0x4c1d95,
        skinColor: 0x7c8a6e,
        eyeColor: 0xef4444,
        hpMult: 1,
        dmgMult: 1,
        speed: 2.4,
        scaleX: 1,
        scaleY: 1,
        scaleZ: 1,
        attackCooldown: 0.85,
        waddleRate: 7.5,
        isRanged: false
    },
    spitter: {
        id: 'spitter',
        name: 'Ambrosious Bile-Spitter',
        coatColor: 0x166534,
        skinColor: 0x65a30d,
        eyeColor: 0x4ade80,
        hpMult: 0.85,
        dmgMult: 0.9,
        speed: 2.15,
        scaleX: 1,
        scaleY: 1,
        scaleZ: 1,
        attackCooldown: 0.85,
        waddleRate: 7.5,
        isRanged: true
    },
    scuttler: {
        id: 'scuttler',
        name: 'Frenzied Scuttler',
        coatColor: 0x7f1d1d,
        skinColor: 0x991b1b,
        eyeColor: 0xfbbf24,
        hpMult: 0.72,
        dmgMult: 0.85,
        speed: 3.85,
        scaleX: 0.82,
        scaleY: 0.76,
        scaleZ: 0.82,
        attackCooldown: 0.85,
        waddleRate: 12,
        isRanged: false
    },
    baron: {
        id: 'baron',
        name: 'Gilded Baron',
        coatColor: 0x78350f,
        skinColor: 0xd6d3d1,
        eyeColor: 0xfef08a,
        hpMult: 1.55,
        dmgMult: 1.35,
        speed: 2.05,
        scaleX: 1.24,
        scaleY: 1.18,
        scaleZ: 1.24,
        attackCooldown: 0.85,
        waddleRate: 7.5,
        isRanged: false
    }
};

export function selectEnemyVariant(roll) {
    if (roll < 0.26) return ENEMY_VARIANTS.spitter;
    if (roll < 0.48) return ENEMY_VARIANTS.scuttler;
    if (roll < 0.66) return ENEMY_VARIANTS.baron;
    return ENEMY_VARIANTS.classic;
}
