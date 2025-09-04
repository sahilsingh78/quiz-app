import os
import whisper

AUDIO_PATH = r"C:\Users\singh\OneDrive\Desktop\temp_audio.wav"

# Confirm file exists
if not os.path.exists(AUDIO_PATH):
    print(f"[❌] File not found: {AUDIO_PATH}")
else:
    print(f"[✅] File found: {AUDIO_PATH}")
    model = whisper.load_model("base")
    result = model.transcribe(AUDIO_PATH)
    print("\n[🔎 Full Result Object]")
    print(result)  # This will help us see what's going on
    print("\n[📝 Transcript Text]")
    print(result.get("text", "[Empty transcript]"))
