import * as THREE from 'three';
import { createLabel } from '../utils/labelHelper.js';

export function createCentrioles() {
    const group = new THREE.Group();

    const createCylinder = () => {
        const cylGroup = new THREE.Group();
        const tubeMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.3 });
        for (let i = 0; i < 9; i++) {
            const angle = (i / 9) * Math.PI * 2;
            const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 1.6, 12), tubeMat);
            tube.position.set(Math.cos(angle) * 0.4, 0, Math.sin(angle) * 0.4);
            tube.userData = {
                name: "Centriole",
                description: "Pair of cylindrical structures involved in organizing microtubules during cell division."
            };
            cylGroup.add(tube);
        }
        return cylGroup;
    };

    const c1 = createCylinder();
    group.add(c1);

    const c2 = createCylinder();
    c2.rotation.z = Math.PI / 2;
    c2.position.set(0.8, 0.8, 0);
    group.add(c2);

    group.position.set(-2, 3.8, 2);

    // Label
    group.add(createLabel('Centriole', [0, 1.8, 0]));

    return group;
}