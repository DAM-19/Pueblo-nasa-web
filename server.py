"""
Servidor local para el sitio web del Pueblo Nasa (Nasa Kiwe).
Ejecuta: python server.py
Abre automáticamente tu navegador en http://localhost:8000
"""

import http.server
import socketserver
import webbrowser
import os
import sys

PORT = 8000
DIRECTORY = os.path.dirname(os.path.abspath(__file__))

class Handler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=DIRECTORY, **kwargs)

def run():
    with socketserver.TCPServer(("", PORT), Handler) as httpd:
        url = f"http://localhost:{PORT}"
        print("=" * 60)
        print("🌍 NASA KIWE - SITIO WEB DEL PUEBLO NASA DE COLOMBIA")
        print(f"Servidor activo en: {url}")
        print("Presiona Ctrl+C para detener el servidor.")
        print("=" * 60)
        try:
            webbrowser.open(url)
        except Exception:
            pass
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print("\nServidor detenido.")

if __name__ == "__main__":
    run()
