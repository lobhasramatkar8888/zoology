import * as THREE from 'three';
import { createLabel } from '../utils/labelHelper.js';

export function createRibosomes() {
    const group = new THREE.Group();
    const geo = new THREE.SphereGeometry(0.08, 8, 8);
    const mat = new THREE.MeshBasicMaterial({ color: 0xfacc15 });

    for (let i = 0; i < 80; i++) {
        const ribo = new THREE.Mesh(geo, mat);
        ribo.position.set(
            (Math.random() - 0.5) * 12,
            (Math.random() - 0.5) * 12,
            (Math.random() - 0.5) * 12
        );
        ribo.userData = {
            name: "Ribosome",
            description: "Granular non-membrane bound structures responsible for protein synthesis."
        };
        group.add(ribo);
    }

    // Label
    group.add(createLabel('Ribosomes', [1.5, 2.5, 4]));

    return group;
}