import * as THREE from 'three';
import { createLabel } from '../utils/labelHelper.js';

export function createPlasmaMembrane() {
    const group = new THREE.Group();

    const geometry = new THREE.SphereGeometry(10, 64, 64, 0, Math.PI * 1.5, 0, Math.PI);
    const material = new THREE.MeshPhysicalMaterial({
        color: 0x38bdf8,
        transparent: true,
        opacity: 0.25,
        roughness: 0.1,
        transmission: 0.8,
        thickness: 0.5,
        side: THREE.DoubleSide
    });

    const mesh = new THREE.Mesh(geometry, material);
    mesh.userData = {
        name: "Plasma Membrane",
        description: "A selectively permeable lipid bilayer outer boundary regulating the entry and exit of molecules."
    };
    group.add(mesh);

    // Label
    group.add(createLabel('Plasma Membrane', [0, -10.2, 0]));

    return group;
}