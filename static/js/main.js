// import * as THREE from 'three';
// import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
// import { CSS2DRenderer } from 'three/addons/renderers/CSS2DRenderer.js';

// // Module Imports
// import { createPlasmaMembrane } from './modules/plasmaMembrane.js';
// import { createMicrovilli } from './modules/microvilli.js';
// import { createCytoplasm } from './modules/cytoplasm.js';
// import { createNucleus } from './modules/nucleus.js';
// import { createCentrioles } from './modules/centriole.js';
// import { createEndoplasmicReticulum } from './modules/endoplasmicReticulum.js';
// import { createGolgiApparatus } from './modules/golgiApparatus.js';
// import { createMitochondria } from './modules/mitochondria.js';
// import { createLysosomesAndPeroxisomes } from './modules/lysosomesPeroxisomes.js';
// import { createRibosomes } from './modules/ribosomes.js';

// // Global Application State
// let scene, camera, renderer, labelRenderer, controls;
// let cellGroup; // Main group holding all organelle modules
// let isRotating = true;
// let labelsVisible = true;

// // Raycasting for object selection
// const raycaster = new THREE.Raycaster();
// const mouse = new THREE.Vector2();

// // Initialize application on DOM load
// document.addEventListener('DOMContentLoaded', () => {
//     init();
//     animate();
// });

// function init() {
//     const container = document.getElementById('canvas-container');

//     // 1. Scene Setup
//     scene = new THREE.Scene();
//     scene.background = new THREE.Color(0x0b0f19);

//     // 2. Camera Setup
//     camera = new THREE.PerspectiveCamera(
//         45,
//         window.innerWidth / window.innerHeight,
//         0.1,
//         1000
//     );
//     camera.position.set(0, 15, 30);

//     // 3. WebGL Renderer Setup
//     renderer = new THREE.WebGLRenderer({ antialias: true });
//     renderer.setSize(window.innerWidth, window.innerHeight);
//     renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
//     renderer.shadowMap.enabled = true;
//     renderer.shadowMap.type = THREE.PCFSoftShadowMap;
//     container.appendChild(renderer.domElement);

//     // 4. CSS2D Renderer Setup (for HTML floating labels)
//     labelRenderer = new CSS2DRenderer();
//     labelRenderer.setSize(window.innerWidth, window.innerHeight);
//     labelRenderer.domElement.style.position = 'absolute';
//     labelRenderer.domElement.style.top = '0px';
//     labelRenderer.domElement.style.pointerEvents = 'none';
//     container.appendChild(labelRenderer.domElement);

//     // 5. Orbit Controls
//     controls = new OrbitControls(camera, renderer.domElement);
//     controls.enableDamping = true;
//     controls.dampingFactor = 0.05;
//     controls.maxDistance = 60;
//     controls.minDistance = 5;

//     // 6. Lighting Setup
//     setupLighting();

//     // 7. Core Group Container for Cell & Build Organelles
//     cellGroup = new THREE.Group();
//     scene.add(cellGroup);

//     buildAnimalCell();

//     // 8. Event Listeners
//     window.addEventListener('resize', onWindowResize);
//     window.addEventListener('pointerdown', onPointerDown);
//     setupUIControls();
// }

// function setupLighting() {
//     const ambientLight = new THREE.AmbientLight(0xffffff, 0.8);
//     scene.add(ambientLight);

//     const dirLight1 = new THREE.DirectionalLight(0xffffff, 1.2);
//     dirLight1.position.set(15, 20, 15);
//     dirLight1.castShadow = true;
//     scene.add(dirLight1);

//     const dirLight2 = new THREE.DirectionalLight(0x38bdf8, 0.6);
//     dirLight2.position.set(-15, -10, -15);
//     scene.add(dirLight2);
// }

// // Assemble all 14 organelle structures from modules
// function buildAnimalCell() {
//     cellGroup.add(createPlasmaMembrane());
//     cellGroup.add(createMicrovilli());
//     cellGroup.add(createCytoplasm());
//     cellGroup.add(createNucleus());
//     cellGroup.add(createCentrioles());
//     cellGroup.add(createEndoplasmicReticulum());
//     cellGroup.add(createGolgiApparatus());
//     cellGroup.add(createMitochondria());
//     cellGroup.add(createLysosomesAndPeroxisomes());
//     cellGroup.add(createRibosomes());
// }

// // Setup Top Left Controls and Inspector Interaction
// function setupUIControls() {
//     const btnRotation = document.getElementById('btn-toggle-rotation');
//     const labelRotation = document.getElementById('label-rotation');
//     const btnLabels = document.getElementById('btn-toggle-labels');
//     const labelVis = document.getElementById('label-visibility');
//     const closeBtn = document.getElementById('close-btn');

//     // Toggle Auto Rotation
//     btnRotation.addEventListener('click', () => {
//         isRotating = !isRotating;
//         labelRotation.textContent = isRotating ? 'Pause Rotation' : 'Resume Rotation';
//         btnRotation.querySelector('.icon').textContent = isRotating ? '⏸' : '▶';
//     });

//     // Toggle CSS2D Labels Visibility
//     btnLabels.addEventListener('click', () => {
//         labelsVisible = !labelsVisible;
//         labelVis.textContent = labelsVisible ? 'Hide Labels' : 'Show Labels';
//         document.querySelectorAll('.cell-label').forEach(label => {
//             label.classList.toggle('hidden', !labelsVisible);
//         });
//     });

//     // Close Inspector Overlay Card
//     closeBtn.addEventListener('click', () => {
//         document.getElementById('organelle-card').classList.add('hidden');
//     });
// }

// // Raycasting click detection to inspect organelles
// function onPointerDown(event) {
//     if (event.target.tagName !== 'CANVAS') return;

//     mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
//     mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;

//     raycaster.setFromCamera(mouse, camera);
//     const intersects = raycaster.intersectObjects(cellGroup.children, true);

//     if (intersects.length > 0) {
//         // Find the first object with metadata attached
//         let target = intersects[0].object;
//         while (target && (!target.userData || !target.userData.name) && target.parent) {
//             target = target.parent;
//         }

//         if (target && target.userData && target.userData.name) {
//             showInspectorCard(target.userData.name, target.userData.description);
//         }
//     }
// }

// function showInspectorCard(title, description) {
//     const card = document.getElementById('organelle-card');
//     document.getElementById('organelle-title').textContent = title;
//     document.getElementById('organelle-desc').textContent = description || 'NCERT Class 11 Biology reference structure.';
//     card.classList.remove('hidden');
// }

// function onWindowResize() {
//     camera.aspect = window.innerWidth / window.innerHeight;
//     camera.updateProjectionMatrix();

//     renderer.setSize(window.innerWidth, window.innerHeight);
//     labelRenderer.setSize(window.innerWidth, window.innerHeight);
// }

// function animate() {
//     requestAnimationFrame(animate);

//     if (isRotating && cellGroup) {
//         cellGroup.rotation.y += 0.003;
//     }

//     controls.update();
//     renderer.render(scene, camera);
//     labelRenderer.render(scene, camera);
// }


import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { CSS2DRenderer } from 'three/addons/renderers/CSS2DRenderer.js';

// Module Imports
import { createPlasmaMembrane } from './modules/plasmaMembrane.js';
import { createMicrovilli } from './modules/microvilli.js';
import { createCytoplasm } from './modules/cytoplasm.js';
import { createNucleus } from './modules/nucleus.js';
import { createCentrioles } from './modules/centriole.js';
import { createEndoplasmicReticulum } from './modules/endoplasmicReticulum.js';
import { createGolgiApparatus } from './modules/golgiApparatus.js';
import { createMitochondria } from './modules/mitochondria.js';
import { createLysosomesAndPeroxisomes } from './modules/lysosomesPeroxisomes.js';
import { createRibosomes } from './modules/ribosomes.js';

// Global Application State
let scene, camera, renderer, labelRenderer, controls;
let cellGroup; // Main group holding all organelle modules
let isRotating = true;
let labelsVisible = true;

// Raycasting for object selection
const raycaster = new THREE.Raycaster();
const mouse = new THREE.Vector2();

// Initialize application on DOM load
document.addEventListener('DOMContentLoaded', () => {
    init();
    animate();
});

function init() {
    const container = document.getElementById('canvas-container');

    // 1. Scene Setup
    scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0b0f19);

    // 2. Camera Setup
    camera = new THREE.PerspectiveCamera(
        45,
        window.innerWidth / window.innerHeight,
        0.1,
        1000
    );
    camera.position.set(0, 15, 30);

    // 3. WebGL Renderer Setup
    renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);

    // 4. CSS2D Renderer Setup
    labelRenderer = new CSS2DRenderer();
    labelRenderer.setSize(window.innerWidth, window.innerHeight);
    labelRenderer.domElement.style.position = 'absolute';
    labelRenderer.domElement.style.top = '0px';
    labelRenderer.domElement.style.left = '0px';
    labelRenderer.domElement.style.pointerEvents = 'none';
    labelRenderer.domElement.style.zIndex = '2';
    document.body.appendChild(labelRenderer.domElement);

    // 5. Orbit Controls
    controls = new OrbitControls(camera, container);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.maxDistance = 60;
    controls.minDistance = 5;

    // 6. Lighting Setup
    setupLighting();

    // 7. Core Group Container for Cell & Build Organelles
    cellGroup = new THREE.Group();
    scene.add(cellGroup);

    buildAnimalCell();

    // 8. Event Listeners
    window.addEventListener('resize', onWindowResize);
    window.addEventListener('pointerdown', onPointerDown);
    setupUIControls();
}

function setupLighting() {
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.8);
    scene.add(ambientLight);

    const dirLight1 = new THREE.DirectionalLight(0xffffff, 1.2);
    dirLight1.position.set(15, 20, 15);
    dirLight1.castShadow = true;
    scene.add(dirLight1);

    const dirLight2 = new THREE.DirectionalLight(0x38bdf8, 0.6);
    dirLight2.position.set(-15, -10, -15);
    scene.add(dirLight2);
}

// Assemble all 14 organelle structures from modules
function buildAnimalCell() {
    cellGroup.add(createPlasmaMembrane());
    cellGroup.add(createMicrovilli());
    cellGroup.add(createCytoplasm());
    cellGroup.add(createNucleus());
    cellGroup.add(createCentrioles());
    cellGroup.add(createEndoplasmicReticulum());
    cellGroup.add(createGolgiApparatus());
    cellGroup.add(createMitochondria());
    cellGroup.add(createLysosomesAndPeroxisomes());
    cellGroup.add(createRibosomes());
}

// Setup Top Left Controls and Inspector Interaction
function setupUIControls() {
    const btnRotation = document.getElementById('btn-toggle-rotation');
    const labelRotation = document.getElementById('label-rotation');
    const btnLabels = document.getElementById('btn-toggle-labels');
    const labelVis = document.getElementById('label-visibility');
    const closeBtn = document.getElementById('close-btn');

    btnRotation.addEventListener('click', () => {
        isRotating = !isRotating;
        labelRotation.textContent = isRotating ? 'Pause Rotation' : 'Resume Rotation';
        btnRotation.querySelector('.icon').textContent = isRotating ? '⏸' : '▶';
    });

    btnLabels.addEventListener('click', () => {
        labelsVisible = !labelsVisible;
        labelVis.textContent = labelsVisible ? 'Hide Labels' : 'Show Labels';
        document.querySelectorAll('.cell-label').forEach(label => {
            label.classList.toggle('hidden', !labelsVisible);
        });
    });

    closeBtn.addEventListener('click', () => {
        document.getElementById('organelle-card').classList.add('hidden');
    });
}

// Raycasting click detection with inner organelle priority
function onPointerDown(event) {
    if (event.target.tagName !== 'CANVAS') return;

    mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
    mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;

    raycaster.setFromCamera(mouse, camera);
    const intersects = raycaster.intersectObjects(cellGroup.children, true);

    if (intersects.length > 0) {
        // Filter out outer boundary hits (Plasma Membrane & Cytoplasm) if inner organelles are clicked
        let selectedObject = null;

        for (let i = 0; i < intersects.length; i++) {
            let target = intersects[i].object;

            // Traverse upwards to find the parent module with userData
            while (target && (!target.userData || !target.userData.name) && target.parent) {
                target = target.parent;
            }

            if (target && target.userData && target.userData.name) {
                const name = target.userData.name;
                
                // If the hit is an internal organelle, prioritize it immediately
                if (name !== 'Plasma Membrane' && name !== 'Cytoplasm') {
                    selectedObject = target;
                    break;
                } else if (!selectedObject) {
                    // Fallback to membrane/cytoplasm only if nothing inside was hit
                    selectedObject = target;
                }
            }
        }

        if (selectedObject) {
            showInspectorCard(selectedObject.userData.name, selectedObject.userData.description);
        }
    }
}

function showInspectorCard(title, description) {
    const card = document.getElementById('organelle-card');
    document.getElementById('organelle-title').textContent = title;
    document.getElementById('organelle-desc').textContent = description || 'NCERT Class 11 Biology reference structure.';
    card.classList.remove('hidden');
}

function onWindowResize() {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();

    renderer.setSize(window.innerWidth, window.innerHeight);
    labelRenderer.setSize(window.innerWidth, window.innerHeight);
}

function animate() {
    requestAnimationFrame(animate);

    if (isRotating && cellGroup) {
        cellGroup.rotation.y += 0.003;
    }

    controls.update();
    renderer.render(scene, camera);
    labelRenderer.render(scene, camera);
}