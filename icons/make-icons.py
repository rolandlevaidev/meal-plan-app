"""Generates icon-180.png and icon-512.png: green rounded square with a white check mark.
Pure Python (zlib + struct), no Pillow needed. Run: python icons/make-icons.py
"""
import struct, zlib, os

BG = (47, 125, 79)      # #2f7d4f
FG = (255, 255, 255)

def png(width, height, rows):
    def chunk(tag, data):
        c = struct.pack('>I', len(data)) + tag + data
        return c + struct.pack('>I', zlib.crc32(tag + data) & 0xffffffff)
    raw = b''.join(b'\x00' + bytes(r) for r in rows)
    return (b'\x89PNG\r\n\x1a\n'
            + chunk(b'IHDR', struct.pack('>IIBBBBB', width, height, 8, 2, 0, 0, 0))
            + chunk(b'IDAT', zlib.compress(raw, 9))
            + chunk(b'IEND', b''))

def dist_to_segment(px, py, ax, ay, bx, by):
    dx, dy = bx - ax, by - ay
    t = max(0.0, min(1.0, ((px - ax) * dx + (py - ay) * dy) / (dx * dx + dy * dy)))
    cx, cy = ax + t * dx, ay + t * dy
    return ((px - cx) ** 2 + (py - cy) ** 2) ** 0.5

def make(size, path):
    s = size
    # check mark: from (0.28,0.52) to (0.44,0.68) to (0.74,0.34), stroke ~ 0.09*s
    a = (0.28 * s, 0.52 * s); b = (0.44 * s, 0.68 * s); c = (0.74 * s, 0.34 * s)
    stroke = 0.045 * s
    rows = []
    for y in range(s):
        row = []
        for x in range(s):
            px, py = x + 0.5, y + 0.5
            d = min(dist_to_segment(px, py, *a, *b), dist_to_segment(px, py, *b, *c))
            # 1px anti-aliasing
            t = max(0.0, min(1.0, stroke - d + 0.5))
            row.extend(int(BG[i] + (FG[i] - BG[i]) * t) for i in range(3))
        rows.append(row)
    with open(path, 'wb') as f:
        f.write(png(s, s, rows))

here = os.path.dirname(os.path.abspath(__file__))
make(180, os.path.join(here, 'icon-180.png'))
make(512, os.path.join(here, 'icon-512.png'))
print('icons written')
