import * as THREE from 'three';
import { createLabel } from '../utils/labelHelper.js';

export function createNucleus() {
    const group = new THREE.Group();

    // 1. Nuclear Envelope
    const envGeo = new THREE.SphereGeometry(3, 32, 32, 0, Math.PI * 1.6, 0, Math.PI);
    const envMat = new THREE.MeshStandardMaterial({
        color: 0xa855f7,
        roughness: 0.3,
        side: THREE.DoubleSide
    });
    const envelope = new THREE.Mesh(envGeo, envMat);
    envelope.userData = {
        name: "Nuclear Envelope",
        description: "Double membrane enclosing the nucleus with nuclear pores allowing transport of materials."
    };
    group.add(envelope);

    // 2. Nucleus Core
    const nucGeo = new THREE.SphereGeometry(2.2, 32, 32);
    const nucMat = new THREE.MeshStandardMaterial({ color: 0xca8a04, roughness: 0.6 });
    const nucleusCore = new THREE.Mesh(nucGeo, nucMat);
    nucleusCore.userData = {
        name: "Nucleus",
        description: "Master control center of the cell housing genetic material (DNA/Chromatin)."
    };
    group.add(nucleusCore);

    // 3. Nucleolus
    const nucleolusGeo = new THREE.SphereGeometry(1, 24, 24);
    const nucleolusMat = new THREE.MeshStandardMaterial({ color: 0xef4444, roughness: 0.2 });
    const nucleolus = new THREE.Mesh(nucleolusGeo, nucleolusMat);
    nucleolus.position.set(0.3, 0.3, 0.3);
    nucleolus.userData = {
        name: "Nucleolus",
        description: "Dense site inside the nucleus responsible for ribosomal RNA (rRNA) synthesis."
    };
    group.add(nucleolus);

    // Labels
    group.add(createLabel('Nuclear Envelope', [-3.2, 2.5, 0]));
    group.add(createLabel('Nucleus', [0, 3.2, 0]));
    group.add(createLabel('Nucleolus', [1.2, 0.5, 1.2]));

    return group;
}