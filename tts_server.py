#!/usr/bin/env python3
"""
Haunted Room TTS Server
Uses facebook/mms-tts-eng from HuggingFace (open source, no API key needed).
Applies horror post-processing: lower sample rate for a deeper, slower voice.
Runs a local HTTP server on port 5001. The Node.js server proxies to this.

Setup:
  pip install -r requirements.txt
  python tts_server.py
"""

import json
import io
import re
import sys
from http.server import HTTPServer, BaseHTTPRequestHandler

import numpy as np
import scipy.io.wavfile as wavfile

# Loaded lazily on first request so the server starts instantly
_model = None
_tokenizer = None
_sample_rate = 16000

def load_model():
    """Load the HuggingFace VITS TTS model."""
    global _model, _tokenizer, _sample_rate
    from transformers import VitsModel, AutoTokenizer
    import torch

    print("Loading HuggingFace TTS model: facebook/mms-tts-eng")
    print("First run downloads model weights (~100MB), please wait...")

    _model = VitsModel.from_pretrained("facebook/mms-tts-eng")
    _tokenizer = AutoTokenizer.from_pretrained("facebook/mms-tts-eng")
    _sample_rate = _model.config.sampling_rate

    print(f"Model loaded. Native sample rate: {_sample_rate}")


def generate_speech(text):
    """Generate audio from text, then apply horror effects."""
    import torch

    # Split into sentences for better synthesis + natural pauses
    sentences = re.split(r'(?<=[.!?])\s+', text)
    sentences = [s.strip() for s in sentences if s.strip()]
    if not sentences:
        sentences = [text]

    all_audio = []
    for sentence in sentences:
        inputs = _tokenizer(sentence, return_tensors="pt")
        with torch.no_grad():
            output = _model(**inputs).waveform
        audio = output.squeeze().numpy()
        all_audio.append(audio)
        # 300ms pause between sentences
        all_audio.append(np.zeros(int(_sample_rate * 0.3)))

    audio = np.concatenate(all_audio)

    # Normalize
    max_val = np.max(np.abs(audio))
    if max_val > 0:
        audio = audio / max_val * 0.9

    # Horror effect: save at lower sample rate.
    # The audio was synthesized at _sample_rate. Playing it back at a lower
    # rate makes the voice deeper and slower — perfect for a ghost narrator.
    horror_rate = int(_sample_rate * 0.72)

    return horror_rate, audio.astype(np.float32)


class TTSHandler(BaseHTTPRequestHandler):
    def do_POST(self):
        global _model

        # Load model on first request
        if _model is None:
            load_model()

        try:
            content_length = int(self.headers.get('Content-Length', 0))
            body = self.rfile.read(content_length)
            data = json.loads(body)
            text = data.get('text', '')

            if not text:
                self.send_response(204)
                self.end_headers()
                return

            rate, audio = generate_speech(text)

            # Write WAV to buffer
            buf = io.BytesIO()
            wavfile.write(buf, rate, audio)
            wav_bytes = buf.getvalue()

            self.send_response(200)
            self.send_header('Content-Type', 'audio/wav')
            self.send_header('Content-Length', str(len(wav_bytes)))
            self.end_headers()
            self.wfile.write(wav_bytes)

        except Exception as e:
            print(f"Error generating speech: {e}", file=sys.stderr)
            self.send_response(500)
            self.end_headers()

    def log_message(self, format, *args):
        pass  # quiet


def main():
    port = 5001
    print(f"\n  👻  Haunted Room TTS Server")
    print(f"      Model: facebook/mms-tts-eng (HuggingFace, open source)")
    print(f"      Voice: Horror-tuned (deep, slow, 0.72x sample rate)")
    print(f"      Listening on http://localhost:{port}")
    print(f"      No API key required — model runs locally.\n")

    server = HTTPServer(('localhost', port), TTSHandler)
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\n  TTS server stopped.")
        server.server_close()


if __name__ == '__main__':
    main()
