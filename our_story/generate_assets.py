import os
import math
import struct
import wave
from PIL import Image, ImageDraw

def generate_heart_gif(output_path):
    print("Generating hearts.gif...")
    frames = []
    width, height = 128, 128
    center_x, center_y = width // 2, height // 2
    
    # 15 frames for a smooth beating heart
    num_frames = 15
    for frame_idx in range(num_frames):
        # Scale oscillates between 2.0 and 3.2
        angle = (frame_idx / num_frames) * 2 * math.pi
        scale = 2.6 + 0.6 * math.sin(angle)
        
        # Create image with soft romantic pink background
        image = Image.new("RGBA", (width, height), (255, 240, 245, 255))
        draw = ImageDraw.Draw(image)
        
        # Calculate heart points
        points = []
        steps = 100
        for i in range(steps):
            t = i * (2 * math.pi / steps)
            # Parametric heart equations
            x = 16 * (math.sin(t) ** 3)
            # Pillow's y coordinates go down, so invert y
            y = 13 * math.cos(t) - 5 * math.cos(2*t) - 2 * math.cos(3*t) - math.cos(4*t)
            
            px = center_x + x * scale
            py = center_y - y * scale
            points.append((px, py))
            
        # Draw the heart in soft romantic crimson/pink
        draw.polygon(points, fill=(225, 45, 85, 255), outline=(200, 20, 60, 255))
        
        # Add some mini floating sparkles/hearts around the main one
        for j in range(3):
            sparkle_angle = angle + j * (2 * math.pi / 3)
            sx = center_x + math.cos(sparkle_angle) * (scale * 12 + 10)
            sy = center_y + math.sin(sparkle_angle) * (scale * 12 + 10)
            draw.ellipse([sx-2, sy-2, sx+2, sy+2], fill=(255, 215, 0, 255)) # Golden sparkles
            
        frames.append(image)
        
    frames[0].save(
        output_path,
        save_all=True,
        append_images=frames[1:],
        optimize=False,
        duration=60, # 60ms per frame
        loop=0 # Infinite loop
    )
    print(f"hearts.gif saved to {output_path}")

def generate_chime_music(output_path):
    print("Generating music.mp3...")
    sample_rate = 44100.0
    duration = 8.0 # 8 seconds of music loop
    
    # Let's create a beautiful soft chime chord arpeggio
    # Frequencies: C4 (261.63), E4 (329.63), G4 (392.00), C5 (523.25)
    # Plus some soft harmonies: G4, E5 (659.25)
    chimes = [
        {"freq": 261.63, "start": 0.0, "decay": 3.0}, # C4
        {"freq": 329.63, "start": 1.0, "decay": 3.0}, # E4
        {"freq": 392.00, "start": 2.0, "decay": 3.0}, # G4
        {"freq": 523.25, "start": 3.0, "decay": 3.0}, # C5
        {"freq": 329.63, "start": 4.0, "decay": 3.0}, # E4
        {"freq": 392.00, "start": 5.0, "decay": 3.0}, # G4
        {"freq": 659.25, "start": 5.5, "decay": 2.5}, # E5
        {"freq": 523.25, "start": 6.5, "decay": 2.0}, # C5
    ]
    
    with wave.open(output_path, 'wb') as wav_file:
        wav_file.setnchannels(1) # mono
        wav_file.setsampwidth(2) # 2 bytes per sample
        wav_file.setframerate(int(sample_rate))
        
        num_samples = int(duration * sample_rate)
        
        for i in range(num_samples):
            t = i / sample_rate
            amplitude = 0.0
            
            # Sum up all active chimes at time t
            for chime in chimes:
                if t >= chime["start"]:
                    dt = t - chime["start"]
                    # Exponential decay factor
                    decay_factor = math.exp(-dt / chime["decay"])
                    # Soft fading out sine wave
                    val = 4000 * decay_factor * math.sin(2.0 * math.pi * chime["freq"] * dt)
                    amplitude += val
            
            # Clip amplitude to 16-bit range
            amplitude = max(-32768, min(32767, amplitude))
            data = struct.pack('<h', int(amplitude))
            wav_file.writeframesraw(data)
            
    print(f"music.mp3 saved to {output_path}")

def copy_girlfriend_photo(src_path, dest_path):
    print(f"Copying and converting photo from {src_path}...")
    try:
        with Image.open(src_path) as img:
            # Convert PNG to RGB JPG format
            img_rgb = img.convert("RGB")
            img_rgb.save(dest_path, "JPEG", quality=90)
        print(f"girlfriend.jpg saved to {dest_path}")
    except Exception as e:
        print(f"Error copying/converting photo: {e}")

if __name__ == "__main__":
    static_dir = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'static')
    os.makedirs(static_dir, exist_ok=True)
    
    # Path of the generated AI image from Gemini artifacts
    src_image = r"C:\Users\Prashant Pal\.gemini\antigravity-ide\brain\71de8f3e-eed9-49e9-a2b7-43ebdb67a4b8\girlfriend_photo_1780838086980.png"
    dest_image = os.path.join(static_dir, 'girlfriend.jpg')
    
    copy_girlfriend_photo(src_image, dest_image)
    generate_heart_gif(os.path.join(static_dir, 'hearts.gif'))
    generate_chime_music(os.path.join(static_dir, 'music.mp3'))
    print("Asset generation complete!")
