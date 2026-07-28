import * as THREE from 'three';
import { createLabel } from '../utils/labelHelper.js';

export function createEndoplasmicReticulum() {
    const group = new THREE.Group();

    // Rough ER
    const rerMat = new THREE.MeshStandardMaterial({ color: 0xec4899, roughness: 0.4, side: THREE.DoubleSide });
    for (let i = 0; i < 3; i++) {
        const radius = 3.6 + (i * 0.5);
        const geo = new THREE.TorusGeometry(radius, 0.2, 16, 32, Math.PI * 1.2);
        const rerSheet = new THREE.Mesh(geo, rerMat);
        rerSheet.rotation.x = Math.PI / 2 + (i * 0.1);
        rerSheet.userData = {
            name: "Rough Endoplasmic Reticulum",
            description: "Network of folded membranes studded with ribosomes, active in protein synthesis."
        };
        group.add(rerSheet);
    }

    // Smooth ER
    const serMat = new THREE.MeshStandardMaterial({ color: 0xf472b6, roughness: 0.4 });
    const serCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(4, -0.5, 0),
        new THREE.Vector3(5, 0.5, 1),
        new THREE.Vector3(5.5, -1, 2)
    ]);
    const serGeo = new THREE.TubeGeometry(serCurve, 20, 0.25, 8, false);
    const serMesh = new THREE.Mesh(serGeo, serMat);
    serMesh.userData = {
        name: "Smooth Endoplasmic Reticulum",
        description: "Tubular membrane system involved in lipid synthesis and detoxification."
    };
    group.add(serMesh);

    // Labels
    group.add(createLabel('Rough ER', [3.8, 1.8, 0]));
    group.add(createLabel('Smooth ER', [5.5, 1.2, 2]));

    return group;
}