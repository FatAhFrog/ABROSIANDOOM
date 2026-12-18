export class ItemModelFactory {
            static iconCache = {};
            static iconRenderer = null;
            static iconScene = null;
            static iconCamera = null;

            static buildMesh(item) {
                const group = new THREE.Group();
                const mat = new THREE.MeshStandardMaterial({
                    color: item.color || 0xa1a1aa,
                    metalness: 0.68,
                    roughness: 0.28
                });
                const goldMat = new THREE.MeshStandardMaterial({
                    color: 0xfbbf24,
                    metalness: 0.85,
                    roughness: 0.22
                });
                const woodMat = new THREE.MeshStandardMaterial({ color: 0x6b3e26, roughness: 0.85 });

                if (item.slot === 'weapon') {
                    switch (item.id) {
                        case 'rusty_crowbar': {
                            const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.028, 0.68, 8), mat);
                            shaft.rotation.x = -0.35;
                            const hook = new THREE.Mesh(new THREE.TorusGeometry(0.08, 0.022, 6, 12, Math.PI), mat);
                            hook.position.set(0, 0.3, -0.14);
                            hook.rotation.y = Math.PI / 2;
                            group.add(shaft, hook);
                            break;
                        }
                        case 'miners_lantern_pick': {
                            const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.032, 0.72, 8), woodMat);
                            handle.rotation.x = -0.35;
                            const pick = new THREE.Mesh(new THREE.TorusGeometry(0.18, 0.028, 6, 12, Math.PI), mat);
                            pick.position.set(0, 0.26, -0.1);
                            pick.rotation.x = Math.PI;
                            const lantern = new THREE.Mesh(new THREE.SphereGeometry(0.06, 8, 8), new THREE.MeshBasicMaterial({ color: 0xfef08a }));
                            lantern.position.set(0, 0.14, -0.2);
                            group.add(handle, pick, lantern);
                            break;
                        }
                        case 'gilded_halberd': {
                            const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.024, 0.9, 8), woodMat);
                            pole.rotation.x = -0.35;
                            const blade = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.26, 0.18), goldMat);
                            blade.position.set(0, 0.34, -0.18);
                            const tip = new THREE.Mesh(new THREE.ConeGeometry(0.04, 0.22, 6), goldMat);
                            tip.position.set(0, 0.48, -0.16);
                            group.add(pole, blade, tip);
                            break;
                        }
                        case 'void_scythe': {
                            const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, 0.88, 8), mat);
                            pole.rotation.x = -0.35;
                            const scytheBlade = new THREE.Mesh(
                                new THREE.TorusGeometry(0.24, 0.03, 6, 14, Math.PI * 0.9),
                                new THREE.MeshBasicMaterial({ color: 0xc084fc })
                            );
                            scytheBlade.position.set(0.14, 0.34, -0.14);
                            group.add(pole, scytheBlade);
                            break;
                        }
                        case 'excalibur_stone_blade': {
                            const hilt = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.032, 0.28, 8), goldMat);
                            hilt.position.set(0, -0.18, 0.05);
                            hilt.rotation.x = -0.35;
                            const guard = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.05, 0.06), goldMat);
                            guard.position.set(0, -0.04, 0);
                            guard.rotation.x = -0.35;
                            const blade = new THREE.Mesh(
                                new THREE.BoxGeometry(0.11, 0.85, 0.028),
                                new THREE.MeshBasicMaterial({ color: 0xe0f2fe })
                            );
                            blade.position.set(0, 0.34, -0.14);
                            blade.rotation.x = -0.35;
                            const aura = new THREE.Mesh(
                                new THREE.BoxGeometry(0.035, 0.78, 0.036),
                                new THREE.MeshBasicMaterial({ color: 0x38bdf8 })
                            );
                            aura.position.copy(blade.position);
                            aura.rotation.copy(blade.rotation);
                            group.add(hilt, guard, blade, aura);
                            break;
                        }
                        case 'mycelial_doom_cannon': {
                            const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.09, 0.56, 10), woodMat);
                            trunk.rotation.x = Math.PI / 2;
                            trunk.position.set(0, 0.04, -0.15);
                            const sporeCap = new THREE.Mesh(
                                new THREE.SphereGeometry(0.14, 12, 10, 0, Math.PI * 2, 0, Math.PI / 2),
                                new THREE.MeshBasicMaterial({ color: 0x4ade80 })
                            );
                            sporeCap.position.set(0, 0.12, -0.2);
                            group.add(trunk, sporeCap);
                            break;
                        }
                        default: {
                            const barrel = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.11, 0.56), mat);
                            barrel.position.set(0, 0.04, -0.15);
                            const grip = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.18, 0.1), woodMat);
                            grip.position.set(0, -0.07, 0.05);
                            grip.rotation.x = 0.25;
                            group.add(barrel, grip);
                            break;
                        }
                    }
                } else if (item.slot === 'head') {
                    const helm = new THREE.Mesh(new THREE.SphereGeometry(0.24, 12, 10, 0, Math.PI * 2, 0, Math.PI * 0.65), mat);
                    const brim = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.035, 6, 16), goldMat);
                    brim.rotation.x = Math.PI / 2;
                    group.add(helm, brim);
                } else if (item.slot === 'chest') {
                    const torso = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.48, 0.26), mat);
                    const trim = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.1, 0.28), goldMat);
                    trim.position.y = 0.18;
                    group.add(torso, trim);
                } else if (item.slot === 'boots') {
                    const left = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.26, 0.22), mat);
                    left.position.set(-0.12, 0, 0);
                    const right = left.clone();
                    right.position.set(0.12, 0, 0);
                    group.add(left, right);
                } else if (item.slot === 'artifact') {
                    const crystal = new THREE.Mesh(
                        new THREE.OctahedronGeometry(0.24, 0),
                        new THREE.MeshBasicMaterial({ color: item.color || 0x38bdf8 })
                    );
                    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.025, 8, 20), goldMat);
                    ring.rotation.x = Math.PI / 3;
                    group.add(crystal, ring);
                } else {
                    const bottle = new THREE.Mesh(
                        new THREE.SphereGeometry(0.2, 12, 10),
                        new THREE.MeshBasicMaterial({ color: item.heal >= 100 ? 0xfbbf24 : 0xef4444 })
                    );
                    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.08, 0.16, 8), goldMat);
                    neck.position.y = 0.22;
                    group.add(bottle, neck);
                }
                return group;
            }

            static renderIconDataURL(item) {
                if (this.iconCache[item.id]) return this.iconCache[item.id];
                try {
                    if (!this.iconRenderer) {
                        this.iconRenderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
                        this.iconRenderer.setSize(96, 96);
                        this.iconScene = new THREE.Scene();
                        this.iconCamera = new THREE.PerspectiveCamera(40, 1, 0.1, 20);
                        this.iconCamera.position.set(0.75, 0.55, 1.35);
                        this.iconCamera.lookAt(0, 0.05, 0);
                        this.iconScene.add(new THREE.AmbientLight(0xffffff, 1.0));
                        const dl = new THREE.DirectionalLight(0xffffff, 1.2);
                        dl.position.set(2, 3, 2);
                        this.iconScene.add(dl);
                    }
                    const holder = new THREE.Group();
                    const mesh = this.buildMesh(item);
                    mesh.rotation.y = 0.65;
                    holder.add(mesh);
                    this.iconScene.add(holder);
                    this.iconRenderer.render(this.iconScene, this.iconCamera);
                    const url = this.iconRenderer.domElement.toDataURL();
                    this.iconScene.remove(holder);
                    this.iconCache[item.id] = url;
                    return url;
                } catch (e) {
                    return '';
                }
            }
        }
