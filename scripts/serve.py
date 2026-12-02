import http.server, functools, os
class H(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header("Cache-Control", "no-store"); super().end_headers()
os.chdir(os.path.join(os.path.dirname(__file__), ".."))
http.server.ThreadingHTTPServer(("0.0.0.0", 4747), H).serve_forever()
