# Our Story - Full-Stack Romantic Web Application

"Our Story" is a beautiful, modern, full-stack web application designed to share romantic memories, track relationship milestones, and surprise your partner with custom interactions and dynamic effects.

## Features
1. **Interactive Landing Page**: Displaying a custom portrait with golden particles, warm sparkles, and smooth parallax effects.
2. **Love Counter**: Live calculation of years, months, days, hours, minutes, and seconds since your chosen anniversary date.
3. **Interactive Love Letter**: A CSS/SVG modeled 3D envelope that opens on click to type out a personalized message with typewriter animations.
4. **Memory Timeline**: Custom glassmorphism cards mapping the milestones of your relationship (First Chat, First Call, Meeting, and Future Goals).
5. **Photo Gallery**: Polaroids style photo grid with hover expansion and dynamic modal lightbox previews.
6. **Surprise Box**: Opens an animated heartbeat modal expressing affection.
7. **Secret Proposal Lockbox**: A secure password-locked screen. Validating the password triggers a proposal request containing a playful escaping "No" button that flees the cursor, making "Yes, Forever!" the only selectable answer.
8. **Floating Music Player**: High-fidelity custom controller widget playing soft background melody (`music.mp3`) with an active vinyl rotation visualizer.
9. **Interactive Customization Panel**: Integrates backend settings via gear menu, allowing real-time edits to the anniversary date, her name/nickname, welcome slogan, and password. Values are synced and saved to the backend `config.json`.
10. **Rich Aesthetic Effects**: Smooth CSS/Canvas render engines generating falling rose petals, floating hearts, and golden sparkles.

## Technologies Used
- **Backend**: Python, Flask
- **Frontend**: HTML5, Vanilla CSS3 (Glassmorphic variables & animations), Vanilla JavaScript (Canvas Particles)
- **Asset Processing**: Pillow (for heart GIF scaling and PNG-to-JPG conversions)

## Project Structure
```
our_story/
│
├── app.py                  # Core Flask backend server
├── config.json             # Stored customizable variables (Created on first run)
├── generate_assets.py      # Script to automatically synthesize default assets
├── requirements.txt        # Python dependency list
│
├── static/                 # Static asset folder
│   ├── style.css           # Premium glassmorphic styling and keyframe animations
│   ├── script.js           # Interactive Canvas particles and AJAX integrations
│   ├── girlfriend.jpg      # Romantic hero image
│   ├── music.mp3           # Soft melodic chime background audio
│   └── hearts.gif          # Pulsating heart animation GIF
│
├── templates/
│   └── index.html          # Main HTML structure using Jinja2 templates
│
└── README.md               # Setup and launch instructions
```

## Setup & Running the Application

### 1. Prerequisite
Ensure you have **Python 3** installed on your system.

### 2. Install Dependencies
Open your command terminal, navigate to the `our_story` directory, and run:
```bash
pip install -r requirements.txt
```

### 3. Run the Application
Start the Flask development server:
```bash
python app.py
```

### 4. Access the Website
Open your browser and navigate to:
```
http://localhost:5050
```
- Custom settings gear is located in the upper-right corner.
- Default Secret Lockbox password: **`love`**
- Default Anniversary date: **June 7, 2024**
