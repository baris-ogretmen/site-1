import http.server,threading,functools
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a):pass
def ac():
    h=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Q,directory='/home/claude/srv3'));threading.Thread(target=h.serve_forever,daemon=True).start();return f'http://127.0.0.1:{h.server_address[1]}/site-1/oyunlar/leylek-postasi.html'
