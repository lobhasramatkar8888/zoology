import * as THREE from 'three';
import { createLabel } from '../utils/labelHelper.js';

export function createMitochondria() {
    const group = new THREE.Group();
    const mat = new THREE.MeshStandardMaterial({ color: 0xef4444, roughness: 0.3 });

    const positions = [
        [4.5, -3, 2.5],
        [-5, 2, -2],
        [2, 5, -3]
    ];

    positions.forEach((pos) => {
        const mitGroup = new THREE.Group();
        const bodyGeo = new THREE.CapsuleGeometry(0.5, 1.4, 8, 16);
        const mesh = new THREE.Mesh(bodyGeo, mat);
        mesh.userData = {
            name: "Mitochondrion",
            description: "Powerhouse of the cell producing cellular energy in the form of ATP via aerobic respiration."
        };
        mitGroup.add(mesh);
        mitGroup.position.set(...pos);
        mitGroup.rotation.set(Math.random(), Math.random(), Math.random());
        group.add(mitGroup);
    });

    // Label
    group.add(createLabel('Mitochondrion', [4.5, -2, 2.5]));

    return group;
}