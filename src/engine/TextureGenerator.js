export class TextureGenerator {
            static createStoneWallTexture() {
                const canvas = document.createElement('canvas');
                canvas.width = 128; canvas.height = 128;
                const ctx = canvas.getContext('2d');
                ctx.fillStyle = '#262429';
                ctx.fillRect(0, 0, 128, 128);
                for (let r = 0; r < 4; r++) {
                    const offset = (r % 2) * 32;
                    for (let c = -1; c <= 2; c++) {
                        const x = c * 64 + offset;
                        const y = r * 32;
                        const shade = 42 + Math.floor(Math.random() * 22);
                        ctx.fillStyle = `rgb(${shade}, ${shade - 2}, ${shade + 4})`;
                        ctx.fillRect(x + 2, y + 2, 60, 28);
                    }
                }
                const tex = new THREE.CanvasTexture(canvas);
                tex.wrapS = THREE.RepeatWrapping; tex.wrapT = THREE.RepeatWrapping;
                tex.magFilter = THREE.NearestFilter;
                return tex;
            }
            static createFloorTexture() {
                const canvas = document.createElement('canvas');
                canvas.width = 128; canvas.height = 128;
                const ctx = canvas.getContext('2d');
                ctx.fillStyle = '#18161a';
                ctx.fillRect(0, 0, 128, 128);
                for (let y = 0; y < 128; y += 32) {
                    for (let x = 0; x < 128; x += 32) {
                        const v = 26 + Math.floor(Math.random() * 14);
                        ctx.fillStyle = `rgb(${v + 2}, ${v}, ${v + 4})`;
                        ctx.fillRect(x + 1, y + 1, 30, 30);
                    }
                }
                const tex = new THREE.CanvasTexture(canvas);
                tex.wrapS = THREE.RepeatWrapping; tex.wrapT = THREE.RepeatWrapping;
                tex.magFilter = THREE.NearestFilter;
                return tex;
            }
            static createHedgeWallTexture() {
                const canvas = document.createElement('canvas');
                canvas.width = 128; canvas.height = 128;
                const ctx = canvas.getContext('2d');
                ctx.fillStyle = '#0f2414';
                ctx.fillRect(0, 0, 128, 128);
                for (let i = 0; i < 420; i++) {
                    const g = 34 + Math.floor(Math.random() * 44);
                    ctx.fillStyle = `rgb(${Math.floor(g * 0.35)}, ${g}, ${Math.floor(g * 0.42)})`;
                    ctx.fillRect(Math.random() * 128, Math.random() * 128, 5, 5);
                }
                const tex = new THREE.CanvasTexture(canvas);
                tex.wrapS = THREE.RepeatWrapping; tex.wrapT = THREE.RepeatWrapping;
                tex.magFilter = THREE.NearestFilter;
                return tex;
            }
            static createGardenFloorTexture() {
                const canvas = document.createElement('canvas');
                canvas.width = 128; canvas.height = 128;
                const ctx = canvas.getContext('2d');
                ctx.fillStyle = '#122014';
                ctx.fillRect(0, 0, 128, 128);
                for (let i = 0; i < 320; i++) {
                    const g = 28 + Math.floor(Math.random() * 28);
                    ctx.fillStyle = `rgba(${Math.floor(g * 0.4)}, ${g}, ${Math.floor(g * 0.45)}, 0.5)`;
                    ctx.fillRect(Math.random() * 128, Math.random() * 128, 4, 4);
                }
                const tex = new THREE.CanvasTexture(canvas);
                tex.wrapS = THREE.RepeatWrapping; tex.wrapT = THREE.RepeatWrapping;
                tex.magFilter = THREE.NearestFilter;
                return tex;
            }
            static createMarsWallTexture() {
                const canvas = document.createElement('canvas');
                canvas.width = 128; canvas.height = 128;
                const ctx = canvas.getContext('2d');
                ctx.fillStyle = '#5c2614';
                ctx.fillRect(0, 0, 128, 128);
                for (let r = 0; r < 4; r++) {
                    const offset = (r % 2) * 32;
                    for (let c = -1; c <= 2; c++) {
                        const x = c * 64 + offset;
                        const y = r * 32;
                        const red = 115 + Math.floor(Math.random() * 38);
                        ctx.fillStyle = `rgb(${red}, ${Math.floor(red * 0.42)}, ${Math.floor(red * 0.22)})`;
                        ctx.fillRect(x + 2, y + 2, 60, 28);
                    }
                }
                const tex = new THREE.CanvasTexture(canvas);
                tex.wrapS = THREE.RepeatWrapping; tex.wrapT = THREE.RepeatWrapping;
                tex.magFilter = THREE.NearestFilter;
                return tex;
            }
            static createMarsFloorTexture() {
                const canvas = document.createElement('canvas');
                canvas.width = 128; canvas.height = 128;
                const ctx = canvas.getContext('2d');
                ctx.fillStyle = '#4a1d0e';
                ctx.fillRect(0, 0, 128, 128);
                for (let i = 0; i < 360; i++) {
                    const v = 90 + Math.floor(Math.random() * 45);
                    ctx.fillStyle = `rgba(${v}, ${Math.floor(v * 0.38)}, ${Math.floor(v * 0.18)}, 0.45)`;
                    ctx.fillRect(Math.random() * 128, Math.random() * 128, 4, 2);
                }
                const tex = new THREE.CanvasTexture(canvas);
                tex.wrapS = THREE.RepeatWrapping; tex.wrapT = THREE.RepeatWrapping;
                tex.magFilter = THREE.NearestFilter;
                return tex;
            }
            static createMoonWallTexture() {
                const canvas = document.createElement('canvas');
                canvas.width = 128; canvas.height = 128;
                const ctx = canvas.getContext('2d');
                ctx.fillStyle = '#9ca3af';
                ctx.fillRect(0, 0, 128, 128);
                for (let r = 0; r < 4; r++) {
                    const offset = (r % 2) * 32;
                    for (let c = -1; c <= 2; c++) {
                        const x = c * 64 + offset;
                        const y = r * 32;
                        const shade = 195 + Math.floor(Math.random() * 35);
                        ctx.fillStyle = `rgb(${shade}, ${shade}, ${shade + 4})`;
                        ctx.fillRect(x + 2, y + 2, 60, 28);
                    }
                }
                const tex = new THREE.CanvasTexture(canvas);
                tex.wrapS = THREE.RepeatWrapping; tex.wrapT = THREE.RepeatWrapping;
                tex.magFilter = THREE.NearestFilter;
                return tex;
            }
            static createMoonFloorTexture() {
                const canvas = document.createElement('canvas');
                canvas.width = 128; canvas.height = 128;
                const ctx = canvas.getContext('2d');
                ctx.fillStyle = '#6b7280';
                ctx.fillRect(0, 0, 128, 128);
                for (let i = 0; i < 200; i++) {
                    const shade = 135 + Math.floor(Math.random() * 55);
                    ctx.fillStyle = `rgba(${shade}, ${shade}, ${shade + 6}, 0.35)`;
                    ctx.beginPath();
                    ctx.arc(Math.random() * 128, Math.random() * 128, 2 + Math.random() * 5, 0, Math.PI * 2);
                    ctx.fill();
                }
                const tex = new THREE.CanvasTexture(canvas);
                tex.wrapS = THREE.RepeatWrapping; tex.wrapT = THREE.RepeatWrapping;
                tex.magFilter = THREE.NearestFilter;
                return tex;
            }
        }

        // ============================================================================
        // 3. 3D ITEM MODEL & ICON FACTORY
        // ============================================================================
