import os
import sys
import subprocess

def install_and_download():
    print("Installing/Upgrading yt-dlp...")
    try:
        subprocess.check_call([sys.executable, "-m", "pip", "install", "--upgrade", "yt-dlp"])
    except Exception as e:
        print(f"Error installing yt-dlp: {e}")
        return False
        
    import yt_dlp
    
    url = "https://www.youtube.com/watch?v=nyuo9-OjNNg"
    static_dir = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'static')
    os.makedirs(static_dir, exist_ok=True)
    
    # We will download it as bestaudio
    temp_template = os.path.join(static_dir, 'music_temp.%(ext)s')
    
    ydl_opts = {
        'format': 'bestaudio/best',
        'outtmpl': temp_template,
        'quiet': False
    }
    
    print(f"Downloading from {url}...")
    try:
        with yt_dlp.YoutubeDL(ydl_opts) as ydl:
            ydl.download([url])
    except Exception as e:
        print(f"Error downloading video: {e}")
        return False
        
    # Find the downloaded file (which will have a format like music_temp.webm or music_temp.m4a)
    files = os.listdir(static_dir)
    downloaded_file = None
    for file in files:
        if file.startswith('music_temp.'):
            downloaded_file = file
            break
            
    if downloaded_file:
        temp_path = os.path.join(static_dir, downloaded_file)
        dest_path = os.path.join(static_dir, 'music.mp3')
        
        # Remove old music.mp3 if it exists
        if os.path.exists(dest_path):
            try:
                os.remove(dest_path)
            except Exception as e:
                print(f"Error removing old music.mp3: {e}")
                
        # Rename downloaded file to music.mp3
        try:
            os.rename(temp_path, dest_path)
            print(f"Successfully downloaded and saved to: {dest_path}")
            return True
        except Exception as e:
            print(f"Error renaming file: {e}")
            return False
    else:
        print("Could not find downloaded temp file.")
        return False

if __name__ == "__main__":
    success = install_and_download()
    if success:
        print("Download complete!")
    else:
        print("Download failed.")
