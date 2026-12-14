"""Server lokal. Jalankan: python server.py"""
import functools, http.server, socket
from pathlib import Path

PORT = 8000
handler = functools.partial(http.server.SimpleHTTPRequestHandler, directory=Path(__file__).parent)
handler_map = http.server.SimpleHTTPRequestHandler.extensions_map
handler_map[".js"] = "text/javascript"

s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
try:
    s.connect(("8.8.8.8", 80)); ip = s.getsockname()[0]
except OSError:
    ip = "127.0.0.1"
finally:
    s.close()

print(f"Laptop: http://localhost:{PORT}\nHP (Wi-Fi sama): http://{ip}:{PORT}")
http.server.ThreadingHTTPServer(("0.0.0.0", PORT), handler).serve_forever()
