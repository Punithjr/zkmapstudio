"""ZKMAP Studio: your own picture server.

Makes pictures on this computer and answers the studio at http://localhost:8080/v1
(the same way as OpenAI: GET /v1/models, POST /v1/images/generations).

    pip install torch diffusers transformers accelerate
    python pictures.py

The first start downloads the model (SD-Turbo: about 2.5 GB with an NVIDIA card, 5 GB without). After that no internet is needed.
A graphics card (NVIDIA, or Apple silicon) is used when there is one; without one it is slow.
SD-Turbo has its own licence: https://huggingface.co/stabilityai/sd-turbo
Another model:   python pictures.py --model stabilityai/sdxl-turbo --side 512
"""
import argparse, base64, hmac, io, json, re, threading, time
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

SITE = 'https://punithjr.github.io'
REFUSED = re.compile(r'\b(nude|nudes|nudity|naked|nsfw|sex|sexy|sexual|porn\w*|erotic\w*|hentai|topless|lingerie|undress\w*)\b', re.I)


class Painter:
    """Loads the model once and makes one picture at a time."""

    def __init__(self, model, side):
        import torch
        from diffusers import AutoPipelineForText2Image
        self.torch, self.name, self.side, self.lock = torch, model, side, threading.Lock()
        self.where = 'cuda' if torch.cuda.is_available() else 'mps' if torch.backends.mps.is_available() else 'cpu'
        small = {'torch_dtype': torch.float16, 'variant': 'fp16'} if self.where == 'cuda' else {'torch_dtype': torch.float32}
        try:
            pipe = AutoPipelineForText2Image.from_pretrained(model, **small)
        except (ValueError, OSError):
            if 'variant' not in small:
                raise
            small.pop('variant')  # this model has no half size files
            pipe = AutoPipelineForText2Image.from_pretrained(model, **small)
        self.pipe = pipe.to(self.where)
        self.turbo = 'turbo' in model.lower()

    def size(self, text):
        """The asked shape, in the size that the model was taught."""
        m = re.fullmatch(r'(\d{2,4})x(\d{2,4})', text or '')
        w, h = (int(m[1]), int(m[2])) if m else (self.side, self.side)
        k = (self.side * self.side / (w * h)) ** 0.5
        return tuple(max(256, min(1536, round(v * k / 64) * 64)) for v in (w, h))

    def paint(self, words, size, seed):
        w, h = self.size(size)
        with self.lock:
            dice = None if seed is None else self.torch.Generator('cpu').manual_seed(seed)
            how = {'num_inference_steps': 4, 'guidance_scale': 0.0} if self.turbo else {'num_inference_steps': 28}
            pic = self.pipe(prompt=words, width=w, height=h, generator=dice, **how).images[0]
        out = io.BytesIO()
        pic.save(out, 'PNG')
        return out.getvalue()


def handler(painter, sites, key):
    class Handler(BaseHTTPRequestHandler):
        protocol_version = 'HTTP/1.1'

        def answer(self, status, body=None):
            data = b'' if body is None else json.dumps(body).encode()
            origin = self.headers.get('Origin')
            self.send_response(status)
            if origin in sites:
                self.send_header('Access-Control-Allow-Origin', origin)
                self.send_header('Access-Control-Allow-Headers', 'Authorization, Content-Type')
                self.send_header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
                self.send_header('Access-Control-Allow-Private-Network', 'true')
            self.send_header('Vary', 'Origin')
            self.send_header('Content-Type', 'application/json')
            self.send_header('Content-Length', str(len(data)))
            self.end_headers()
            self.wfile.write(data)

        def bad(self, status, why):
            self.close_connection = True  # what was sent may not have been read
            self.answer(status, {'error': {'message': why}})

        def allowed(self):
            """Only the studio may use this server, not any page that happens to be open."""
            origin = self.headers.get('Origin')
            if origin and origin not in sites:
                self.bad(403, f'{origin} is not allowed. Start with --site {origin}')
            elif key and not hmac.compare_digest(self.headers.get('Authorization', '').encode(), f'Bearer {key}'.encode()):
                self.bad(401, 'wrong key')
            else:
                return True

        def do_OPTIONS(self):
            self.answer(204)

        def do_GET(self):
            if not self.allowed():
                return
            if self.path == '/v1/models':
                self.answer(200, {'object': 'list', 'data': [{'id': painter.name, 'object': 'model'}]})
            else:
                self.bad(404, 'not found')

        def do_POST(self):
            if not self.allowed():
                return
            if self.path != '/v1/images/generations':
                return self.bad(404, 'not found')
            try:
                n = int(self.headers.get('Content-Length', 0))
                if not 0 < n <= 100_000:
                    raise ValueError
                ask = json.loads(self.rfile.read(n))
                words, seed = ask['prompt'].strip(), ask.get('seed')
                if not words or (seed is not None and not (type(seed) is int and 0 <= seed < 2 ** 63)):
                    raise ValueError
            except (ValueError, KeyError, TypeError, AttributeError):
                return self.bad(400, 'send JSON with a prompt')
            if REFUSED.search(words):
                return self.bad(400, 'this picture is not made here')
            t = time.time()
            try:
                pic = painter.paint(words, ask.get('size') if isinstance(ask.get('size'), str) else '', seed)
            except Exception as e:  # out of memory and the like: the studio is told, the server stays up
                print('failed:', e)
                return self.bad(500, f'the picture could not be made: {type(e).__name__}')
            print(f'picture ready in {time.time() - t:.0f} s')
            self.answer(200, {'created': int(time.time()), 'data': [{'b64_json': base64.b64encode(pic).decode()}]})

    return Handler


def main():
    a = argparse.ArgumentParser(description='Picture server for ZKMAP Studio')
    a.add_argument('--model', default='stabilityai/sd-turbo', help='a text to image model of huggingface.co')
    a.add_argument('--side', type=int, default=512, help='size of a square picture of this model')
    a.add_argument('--port', type=int, default=8080)
    a.add_argument('--key', default='', help='if set, the studio has to give the same key')
    a.add_argument('--site', action='append', default=[], help='another page that may use this server')
    o = a.parse_args()
    print('Opening the model. The first time it is downloaded, please wait...')
    painter = Painter(o.model, o.side)
    server = ThreadingHTTPServer(('127.0.0.1', o.port), handler(painter, {SITE, 'http://localhost:8000', *o.site}, o.key))
    print(f'Ready ({painter.where}). Write this address in the studio: http://localhost:{o.port}/v1')
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print('Stopped.')


if __name__ == '__main__':
    main()
