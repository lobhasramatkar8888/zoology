import * as THREE from 'three';
import { createLabel } from '../utils/labelHelper.js';

export function createGolgiApparatus() {
    const group = new THREE.Group();
    const mat = new THREE.MeshStandardMaterial({ color: 0x10b981, roughness: 0.3 });

    for (let i = 0; i < 5; i++) {
        const scale = 1 - (Math.abs(i - 2) * 0.15);
        const geo = new THREE.CylinderGeometry(1.8 * scale, 1.8 * scale, 0.15, 32);
        const stack = new THREE.Mesh(geo, mat);
        stack.position.set(0, i * 0.28, 0);
        stack.scale.set(1, 1, 0.4);
        stack.rotation.y = 0.3;
        stack.userData = {
            name: "Golgi Apparatus",
            description: "System of flattened sacs modifying, sorting, and packaging proteins for transport."
        };
        group.add(stack);
    }

    group.position.set(-4.5, -1, 3);

    // Label
    group.add(createLabel('Golgi Apparatus', [0, 1.8, 0]));

    return group;
}