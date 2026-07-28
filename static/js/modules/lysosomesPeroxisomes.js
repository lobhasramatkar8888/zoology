import * as THREE from 'three';
import { createLabel } from '../utils/labelHelper.js';

export function createLysosomesAndPeroxisomes() {
    const group = new THREE.Group();

    // Lysosomes
    const lysoMat = new THREE.MeshStandardMaterial({ color: 0x8b5cf6, roughness: 0.2 });
    const lysoPos = [[-3, -4, 2], [3, 4, -2]];
    lysoPos.forEach(pos => {
        const lyso = new THREE.Mesh(new THREE.SphereGeometry(0.45, 16, 16), lysoMat);
        lyso.position.set(...pos);
        lyso.userData = {
            name: "Lysosome",
            description: "Membrane-bound digestive vesicle containing hydrolytic enzymes to break down waste."
        };
        group.add(lyso);
    });

    // Peroxisomes
    const peroxMat = new THREE.MeshStandardMaterial({ color: 0x06b6d4, roughness: 0.2 });
    const peroxPos = [[2, -4, -3], [-4, -2, -3]];
    peroxPos.forEach(pos => {
        const perox = new THREE.Mesh(new THREE.SphereGeometry(0.35, 16, 16), peroxMat);
        perox.position.set(...pos);
        perox.userData = {
            name: "Peroxisome",
            description: "Small organelle containing oxidative enzymes that detoxify harmful substances like H2O2."
        };
        group.add(perox);
    });

    // Labels
    group.add(createLabel('Lysosome', [-3, -3.2, 2]));
    group.add(createLabel('Peroxisome', [2, -3.3, -3]));

    return group;
}