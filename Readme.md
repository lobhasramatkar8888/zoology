## 3D Animal Cell Prototype

An interactive 3D representation of an animal cell, created to help students explore cell structures and their functions. The project presents a labeled, rotatable model in a clear dark interface and is aligned with the NCERT Class 11 Biology syllabus.

### Live Demo

Visit the deployed project at: https://threed-animal-cell-prototype.onrender.com/

### Features

- Interactive 3D animal cell model
- Automatic and manually controlled rotation
- Toggleable organelle labels
- Clickable structures with a detailed inspector card
- Plasma membrane and microvilli
- Nucleus and cytoplasm
- Centrioles
- Rough and smooth endoplasmic reticulum
- Golgi apparatus
- Mitochondria
- Lysosomes and peroxisomes
- Ribosomes

### Controls

- **Rotate:** Drag the model with your mouse or trackpad.
- **Zoom:** Use the scroll wheel or pinch gesture.
- **Pause/Resume:** Use the rotation control at the top left.
- **Labels:** Use the label visibility control to show or hide organelle names.
- **Inspect:** Click an organelle to view its name and functional description.

### Technology

- Python and Flask
- Three.js
- HTML, CSS, and JavaScript
- Gunicorn for deployment

### Run Locally

1. Create and activate a virtual environment:

   ```bash
   python -m venv .venv
   source .venv/bin/activate
   ```

2. Install the dependencies:

   ```bash
   pip install -r requirements.txt
   ```

3. Start the Flask development server:

   ```bash
   python app.py
   ```

4. Open `http://127.0.0.1:5000` in your browser.

