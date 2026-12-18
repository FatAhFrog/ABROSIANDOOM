import { META_KEY } from '../constants.js';

export function loadMetaProgress() {
    try {
        const raw = localStorage.getItem(META_KEY);
        if (raw) {
            const parsed = JSON.parse(raw);
            return {
                points: parsed.points || 0,
                spawnLevel: parsed.spawnLevel || 0,
                difficultyLevel: parsed.difficultyLevel || 0,
                qualityLevel: parsed.qualityLevel || 0
            };
        }
    } catch (e) {}
    return { points: 0, spawnLevel: 0, difficultyLevel: 0, qualityLevel: 0 };
}

export function saveMetaProgress(meta) {
    try {
        localStorage.setItem(META_KEY, JSON.stringify(meta));
    } catch (e) {}
}
