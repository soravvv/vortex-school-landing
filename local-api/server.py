"""Local-only registration endpoint for frontend integration testing."""
from http.server import BaseHTTPRequestHandler, HTTPServer
import json, re
from urllib.parse import urlsplit

PROGRAMS = {"Digital Foundations", "Data & Analytics", "Product & Design"}

class Handler(BaseHTTPRequestHandler):
    def respond(self, status, payload):
        data = json.dumps(payload).encode('utf-8')
        self.send_response(status)
        self.send_header('Content-Type', 'application/json; charset=utf-8')
        self.send_header('Access-Control-Allow-Origin', 'http://localhost:5173')
        self.send_header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
        self.send_header('Access-Control-Allow-Headers', 'Content-Type')
        self.send_header('Content-Length', str(len(data)))
        self.end_headers()
        self.wfile.write(data)

    def do_OPTIONS(self):
        self.respond(204, {})

    def do_GET(self):
        if urlsplit(self.path).path == '/health':
            self.respond(200, {'status': 'ok', 'service': 'vortex-registration'})
        else:
            self.respond(404, {'error': 'Not found'})

    def do_POST(self):
        if urlsplit(self.path).path != '/api/register':
            return self.respond(404, {'error': 'Not found'})
        try:
            size = int(self.headers.get('Content-Length', '0'))
            if size < 1 or size > 8192:
                return self.respond(413, {'error': 'Invalid payload size'})
            obj = json.loads(self.rfile.read(size))
            name = obj.get('full_name', '')
            email = obj.get('email', '')
            program = obj.get('program', '')
            consent = obj.get('consent')
            valid = isinstance(name, str) and 2 <= len(name.strip()) <= 80
            valid = valid and isinstance(email, str) and bool(re.fullmatch(r'[^@\s]+@[^@\s]+\.[^@\s]+', email))
            valid = valid and program in PROGRAMS and consent is True
            if not valid:
                return self.respond(422, {'error': 'Invalid registration fields'})
            # Local test acknowledgment; do not store submitted data.
            return self.respond(201, {'status': 'accepted', 'message': "Thanks for your interest. We'll be in touch about your selected pathway."})
        except (ValueError, TypeError, json.JSONDecodeError):
            return self.respond(400, {'error': 'Invalid JSON'})

if __name__ == '__main__':
    HTTPServer(('127.0.0.1', 8765), Handler).serve_forever()
