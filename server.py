from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import sys
import webbrowser

if __name__ == "__main__":
    root = Path(__file__).resolve().parent / "site"
    handler = partial(SimpleHTTPRequestHandler, directory=str(root))
    try:
        with ThreadingHTTPServer(("127.0.0.1", 4173), handler) as server:
            print("TBA is running at http://127.0.0.1:4173/", flush=True)
            print("Keep this window open. Press Ctrl+C to stop.", flush=True)
            if "--no-browser" not in sys.argv:
                webbrowser.open("http://127.0.0.1:4173/")
            server.serve_forever()
    except KeyboardInterrupt:
        pass
    except OSError as exc:
        print("Could not start TBA:", exc, file=sys.stderr)
        sys.exit(1)
