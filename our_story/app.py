import os
import json
from flask import Flask, render_template, request, jsonify

app = Flask(__name__)

# Config path
CONFIG_PATH = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'config.json')

# Default configurations
DEFAULT_CONFIG = {
    "anniversary_date": "2026-06-04",
    "girlfriend_name": "Manvi",
    "welcome_message": "This is the story of how my best friend became my favorite person.",
    "secret_password": "love",
    "secret_message": "Will you stay with me forever? ❤️",
    "timeline": [
        {
            "date": "April 2025",
            "title": "We Met",
            "description": "Our paths crossed for the first time. We didn't know it then, but this was the start of everything."
        },
        {
            "date": "April 2025 - June 2026",
            "title": "One Year of Friendship",
            "description": "From late-night calls to inside jokes, you became my absolute best friend and the first person I wanted to share everything with."
        },
        {
            "date": "June 4, 2026",
            "title": "Lovers",
            "description": "3 days ago, we finally took the leap. My best friend officially became my favorite person, and my heart has never been happier."
        }
    ]
}

def load_config():
    if not os.path.exists(CONFIG_PATH):
        with open(CONFIG_PATH, 'w', encoding='utf-8') as f:
            json.dump(DEFAULT_CONFIG, f, indent=4, ensure_ascii=False)
        return DEFAULT_CONFIG
    try:
        with open(CONFIG_PATH, 'r', encoding='utf-8') as f:
            return json.load(f)
    except Exception:
        return DEFAULT_CONFIG

def save_config(config_data):
    try:
        with open(CONFIG_PATH, 'w', encoding='utf-8') as f:
            json.dump(config_data, f, indent=4, ensure_ascii=False)
        return True
    except Exception:
        return False

@app.route('/')
def index():
    config = load_config()
    return render_template('index.html', config=config)

@app.route('/api/config', methods=['GET', 'POST'])
def api_config():
    if request.method == 'GET':
        return jsonify(load_config())
    elif request.method == 'POST':
        new_data = request.json
        current_config = load_config()
        # Update fields
        for key in ["anniversary_date", "girlfriend_name", "welcome_message", "secret_password", "secret_message", "timeline"]:
            if key in new_data:
                current_config[key] = new_data[key]
        if save_config(current_config):
            return jsonify({"success": True, "config": current_config})
        else:
            return jsonify({"success": False, "message": "Failed to save configuration."}), 500

@app.route('/api/secret', methods=['POST'])
def api_secret():
    data = request.json or {}
    password = data.get('password', '')
    config = load_config()
    if password.lower() == config.get('secret_password', 'love').lower():
        return jsonify({
            "success": True,
            "message": config.get('secret_message', "Will you stay with me forever? ❤️")
        })
    else:
        return jsonify({
            "success": False,
            "message": "Incorrect secret key. Try again, my love! ❤️"
        })

if __name__ == '__main__':
    # Ensure static and templates folders exist
    os.makedirs(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'static'), exist_ok=True)
    os.makedirs(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'templates'), exist_ok=True)
    
    print("Starting Flask application on port 5050...")
    app.run(host='0.0.0.0', port=5050, debug=True)
