// import { CSS2DObject } from 'three/addons/renderers/CSS2DRenderer.js';

// /**
//  * Creates and positions a CSS2D label element with a pointing arrow.
//  * @param {string} text - The display text for the label.
//  * @param {THREE.Vector3 | number[]} position - Vector3 or [x, y, z] coordinates.
//  * @returns {CSS2DObject} The formatted CSS2D object.
//  */
// export function createLabel(text, position) {
//     const labelContainer = document.createElement('div');
//     labelContainer.className = 'cell-label-container';

//     // Label Text Element
//     const textSpan = document.createElement('span');
//     textSpan.className = 'cell-label-text';
//     textSpan.textContent = text;

//     // Pointer Arrow SVG
//     const arrowSvg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
//     arrowSvg.setAttribute('class', 'label-arrow');
//     arrowSvg.setAttribute('width', '24');
//     arrowSvg.setAttribute('height', '24');
//     arrowSvg.setAttribute('viewBox', '0 0 24 24');

//     const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
//     path.setAttribute('d', 'M2 12h16m0 0l-6-6m6 6l-6 6'); // Right pointing arrow path
//     path.setAttribute('stroke', '#38bdf8');
//     path.setAttribute('stroke-width', '2');
//     path.setAttribute('stroke-linecap', 'round');
//     path.setAttribute('stroke-linejoin', 'round');
//     path.setAttribute('fill', 'none');

//     arrowSvg.appendChild(path);

//     labelContainer.appendChild(textSpan);
//     labelContainer.appendChild(arrowSvg);

//     const labelObj = new CSS2DObject(labelContainer);

//     if (Array.isArray(position)) {
//         labelObj.position.set(position[0], position[1], position[2]);
//     } else {
//         labelObj.position.copy(position);
//     }

//     return labelObj;
// }

import { CSS2DObject } from 'three/addons/renderers/CSS2DRenderer.js';

/**
 * Creates and positions a CSS2D label element.
 * @param {string} text - The display text for the label.
 * @param {THREE.Vector3 | number[]} position - Vector3 or [x, y, z] coordinates.
 * @returns {CSS2DObject} The formatted CSS2D object.
 */
export function createLabel(text, position) {
    const labelDiv = document.createElement('div');
    labelDiv.className = 'cell-label';
    labelDiv.textContent = text;

    const labelObj = new CSS2DObject(labelDiv);

    if (Array.isArray(position)) {
        labelObj.position.set(position[0], position[1], position[2]);
    } else {
        labelObj.position.copy(position);
    }

    return labelObj;
}