import * as THREE from 'three';
import { createLabel } from '../utils/labelHelper.js';

export function createMicrovilli() {
    const group = new THREE.Group();
    const mat = new THREE.MeshStandardMaterial({ color: 0x7dd3fc, roughness: 0.4 });

    for (let i = -3; i <= 3; i += 0.8) {
        for (let j = -1; j <= 1; j += 0.8) {
            const geo = new THREE.CylinderGeometry(0.12, 0.15, 1.2, 12);
            const finger = new THREE.Mesh(geo, mat);
            finger.position.set(i + (Math.random() * 0.2), 9.8, j + (Math.random() * 0.2));
            finger.rotation.z = (Math.random() - 0.5) * 0.2;
            finger.userData = {
                name: "Microvilli",
                description: "Microscopic cellular membrane protrusions that increase surface area for absorption."
            };
            group.add(finger);
        }
    }

    // Label
    group.add(createLabel('Microvilli', [0, 10.8, 0]));

    return group;
}