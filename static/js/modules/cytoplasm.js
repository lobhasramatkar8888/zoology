import * as THREE from 'three';
import { createLabel } from '../utils/labelHelper.js';

export function createCytoplasm() {
    const group = new THREE.Group();
    const geo = new THREE.SphereGeometry(9.6, 32, 32);
    const mat = new THREE.MeshBasicMaterial({
        color: 0x0284c7,
        transparent: true,
        opacity: 0.08,
        wireframe: true
    });

    const mesh = new THREE.Mesh(geo, mat);
    mesh.userData = {
        name: "Cytoplasm",
        description: "The jelly-like fluid matrix (cytosol) filling the cell where metabolic reactions take place."
    };
    group.add(mesh);

    // Label
    group.add(createLabel('Cytoplasm', [-6, -6, 0]));

    return group;
}