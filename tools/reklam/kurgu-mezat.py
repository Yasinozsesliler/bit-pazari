# Bit Pazarı "Canlı Mezat" reklamı (1080x1920, 30 fps, ~15 sn): Pazargram canlı yayın mezatı → pazarlık → UV inceleme → kapanış.
# Kullanım: python3 tools/reklam/kurgu-mezat.py <hd-klasörü> <ses-klasörü> <efekt-klasörü> <müzik.wav> <çıktı.mp4>
import cv2, numpy as np, subprocess, sys, os
from PIL import Image, ImageDraw, ImageFont
HD, SES, SFX, MUZ, OUT = sys.argv[1:6]
# isteğe bağlı: bazı sahneler başka çekim klasöründen (ör. pazarlik=/yol,inceleme=/yol)
KAYNAK = dict(x.split('=') for x in sys.argv[6].split(',')) if len(sys.argv) > 6 else {}
FF = '/usr/local/bin/ffmpeg'; W, H, FPS = 1080, 1920, 30
F = lambda n: ImageFont.truetype('/usr/share/fonts/truetype/google-fonts/Poppins-Bold.ttf', int(n))
def ease(u): u = min(1, max(0, u)); return u * u * (3 - 2 * u)
def lin(t, a, b, x, y): return x + (y - x) * ease((t - a) / (b - a))
_c = {}
def ham(d, n):
    p = f'{KAYNAK.get(d, HD)}/{d}/{int(n):05d}.jpg'
    if p not in _c:
        if len(_c) > 40: _c.clear()
        _c[p] = cv2.imread(p)
    return _c[p]
def kucuk(im): return cv2.resize(im, (54, 96)).astype(np.int16)
def kare(d, n):
    # tek karelik geçiş parlamalarını (yeniden çizim anı) komşu kareyle değiştir
    a = ham(d, n)
    if n > 1 and os.path.exists(f'{KAYNAK.get(d, HD)}/{d}/{int(n)+1:05d}.jpg'):
        p, q = ham(d, n - 1), ham(d, n + 1)
        if np.abs(kucuk(a) - kucuk(p)).mean() > 12 and np.abs(kucuk(p) - kucuk(q)).mean() < 8: return p
    return a
def kirp(img, cx, cy, gen, z=1.0, s=4):
    g = gen / z; h = g * 16 / 9; k = W / (g * s)
    return cv2.warpAffine(img, np.float32([[k, 0, -(cx - g / 2) * s * k], [0, k, -(cy - h / 2) * s * k]]), (W, H), flags=cv2.INTER_AREA, borderMode=cv2.BORDER_REPLICATE)
TEL = lambda im, z=1.0: bant(kirp(im, 216, 398, 396, z, 4))          # telefon ekranı (çekim 432×768 @4x)
TAM = lambda im, z=1.0, cy=384, sk=4: bant(kirp(im, 216, cy, 432, z, sk))
TAMB = lambda im, z=1.0, cy=384: kirp(im, 216, cy, 432, z, 4)     # tam ekran (@5x)
ARKA = np.zeros((H, W, 3), np.uint8)
for y in range(H): ARKA[y] = (int(18 + 10 * y / H), int(14 + 8 * y / H), int(28 + 12 * y / H))
def bant(fr):
    # oyun ekranı %85 boyutta altta; üstte yazı bandı
    k = 0.85; g = cv2.resize(fr, (int(W * k), int(H * k)), interpolation=cv2.INTER_AREA)
    c = ARKA.copy(); x0 = (W - g.shape[1]) // 2; y0 = H - g.shape[0] - 18
    c[y0:y0 + g.shape[0], x0:x0 + g.shape[1]] = g
    return c
def flas(fr, t, a, g=0.6, d=0.25):
    if a <= t < a + d: k = g * (1 - (t - a) / d); return cv2.addWeighted(fr, 1 - k, np.full_like(fr, 255), k, 0)
    return fr
def pop(t, a, b, boy):
    if t < a or t > b: return boy, 0
    u = (t - a) / 0.16; sc = 1.0 if u >= 1 else 0.55 + 0.55 * np.sin(u * np.pi / 2)
    return boy * sc, min(1, (b - t) / 0.12)
def yazi(fr, og):
    im = Image.fromarray(cv2.cvtColor(fr, cv2.COLOR_BGR2RGB)).convert('RGBA')
    for (m, x, y, boy, renk, kon, op) in og:
        if op <= 0.01: continue
        lay = Image.new('RGBA', im.size, (0, 0, 0, 0)); ImageDraw.Draw(lay).text((x, y), m, font=F(boy), fill=renk + (255,), anchor='mm', stroke_width=kon, stroke_fill=(0, 0, 0, 255))
        if op < 1: lay.putalpha(lay.getchannel('A').point(lambda a: int(a * op)))
        im = Image.alpha_composite(im, lay)
    return cv2.cvtColor(np.array(im.convert('RGB')), cv2.COLOR_RGB2BGR)
ALTIN, BEYAZ, KIRMIZI = (255, 205, 60), (255, 255, 255), (255, 80, 90)
B = [0, 1.6, 4.1, 7.0, 9.6, 12.9, 17.0]
def cerceve(T):
    if T < B[1]:
        t = T; fr = TEL(kare('mezat', 1 + round(t * 30)), lin(t, 0, 1.6, 1.0, 1.18))
        b, o = pop(t, 0.1, 1.6, 88)
        return yazi(fr, [('BİT PAZARINDAN', 540, 110, b, BEYAZ, 9, o), ('UCUZA ALDIM...', 540, 215, b, ALTIN, 9, o)])
    if T < B[2]:
        t = T - B[1]; fr = TEL(kare('mezat', 48 + round(t * 30)), lin(t, 0, 2.5, 1.0, 1.03)); fr = flas(fr, t, 0, 0.5, 0.2)
        b, o = pop(t, 0.15, 2.5, 86)
        return yazi(fr, [('CANLI YAYINDA', 540, 110, b, BEYAZ, 9, o), ('MEZATA ÇIKARDIM!', 540, 215, b, KIRMIZI, 9, o)])
    if T < B[3]:
        t = T - B[2]; fr = TEL(kare('satis', 10 + round(t * 30)), lin(t, 0, 2.9, 1.0, 1.04)); fr = flas(fr, t, 1.8, 0.55, 0.25)
        og = []
        for (m, a, b, r, by) in [('BİR!', 0.2, 1.0, BEYAZ, 150), ('İKİ!', 1.0, 1.77, BEYAZ, 150), ('SATILDI!', 1.77, 2.9, ALTIN, 170)]:
            bb, oo = pop(t, a, b, by); og.append((m, 540, 165, bb * 0.85, r, 11, oo))
        return yazi(fr, og)
    if T < B[4]:
        t = T - B[3]; fr = TEL(kare('harita', 8 + round(t * 30)), lin(t, 0, 2.6, 1.0, 1.03)); fr = flas(fr, t, 0, 0.5, 0.2)
        b, o = pop(t, 0.1, 2.6, 84)
        return yazi(fr, [("İSTANBUL'UN DÖRT BİR", 540, 110, b, BEYAZ, 9, o), ('YANINDA DÜKKÂN AÇ!', 540, 215, b, ALTIN, 9, o)])
    if T < B[5]:
        t = T - B[4]
        if t < 1.1: fr = TAM(kare('pazarlik', 40 + round(t * 30)), lin(t, 0, 1.1, 1.1, 1.18), 330, 5 if 'pazarlik' in KAYNAK else 4)
        elif t < 2.2: fr = TAM(kare('inceleme', 85 + round((t - 1.1) * 30)), lin(t, 1.1, 2.2, 1.12, 1.2), 300, 5 if 'inceleme' in KAYNAK else 4)
        else: fr = TEL(kare('satis', 95 + round((t - 2.2) * 30)), lin(t, 2.2, 3.3, 1.0, 1.04))
        fr = flas(fr, t, 1.1, 0.4, 0.15); fr = flas(fr, t, 2.2, 0.4, 0.15)
        og = []
        for (m, a, b, r) in [('PAZARLIK ET', 0.0, 1.1, BEYAZ), ('SAHTESİNİ AYIR', 1.1, 2.2, (190, 140, 255)), ('PAHALIYA SAT!', 2.2, 3.3, ALTIN)]:
            bb, oo = pop(t, a, b, 104); og.append((m, 540, 165, bb, r, 10, oo))
        return yazi(fr, og)
    t = T - B[5]
    fr = TAMB(kare('menu', min(105, 1 + round(t * 30))), lin(t, 0, 4.1, 1.0, 1.06), 384); fr = flas(fr, t, 0, 0.6, 0.3)
    fr[1300:] = (fr[1300:] * 0.35).astype(np.uint8)
    p = 1 + 0.04 * np.sin(t * 7) if t > 1.2 else 1; op = min(1, max(0, (t - 0.9) / 0.25))
    if op > 0:
        ov = fr.copy(); w2, h2 = int(410 * p), int(78 * p)
        cv2.rectangle(ov, (540 - w2 + h2, 1500 - h2), (540 + w2 - h2, 1500 + h2), (60, 205, 255), -1)
        for cx in (540 - w2 + h2, 540 + w2 - h2): cv2.circle(ov, (cx, 1500), h2, (60, 205, 255), -1, cv2.LINE_AA)
        fr = cv2.addWeighted(ov, op, fr, 1 - op, 0)
    return yazi(fr, [('ÜCRETSİZ İNDİR', 540, 1500, 76 * p, (25, 18, 10), 0, op), ('App Store · Google Play', 540, 1680, 60, BEYAZ, 6, min(1, max(0, (t - 1.3) / 0.25)))])
TOPLAM = B[-1]
tmpv = OUT.replace('.mp4', '-v.mp4')
pr = subprocess.Popen([FF, '-y', '-v', 'error', '-f', 'rawvideo', '-pix_fmt', 'bgr24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '17', '-pix_fmt', 'yuv420p', tmpv], stdin=subprocess.PIPE)
for i in range(int(round(TOPLAM * FPS))): pr.stdin.write(cerceve(i / FPS).tobytes())
pr.stdin.close(); pr.wait()
ins, fc, lab = [], [], []
def ekle(src, o, v, f=''):
    i = 1 + sum(1 for x in ins if x == '-i'); ins.extend(src)
    fc.append(f'[{i}:a]{f}{"," if f else ""}adelay={int(o*1000)}|{int(o*1000)},volume={v}[s{i}]'); lab.append(f'[s{i}]')
for k, o in [('bp1', 0.1), ('bp2', 1.7), ('bp3', 4.3), ('bp6', 7.15), ('bp4', 9.7), ('bp5', 13.1)]: ekle(['-i', f'{SES}/anlatici-{k}.mp3'], o, 1.9)
ekle(['-i', MUZ], 0, 0.4, f'afade=t=out:st={TOPLAM - 1}:d=1')
for (f, o, v) in [('whoosh', 1.55, 0.5), ('click', 1.3, 0.5), ('tap', 4.3, 0.6), ('tap', 5.1, 0.6), ('slam', 5.87, 0.7), ('cash', 5.9, 0.8), ('applause', 5.95, 0.35), ('whoosh', 6.95, 0.5), ('click', 8.3, 0.5), ('click', 9.3, 0.5), ('whoosh', 9.55, 0.5), ('whoosh', 10.7, 0.4), ('chime', 11.85, 0.6), ('cash', 11.95, 0.5), ('whoosh', 12.85, 0.6), ('win', 13.0, 0.4)]:
    ekle(['-i', f'{SFX}/{f}.wav'], o, v)
fcs = ';'.join(fc) + ';' + ''.join(lab) + f'amix=inputs={len(lab)}:normalize=0,alimiter=limit=0.95,atrim=0:{TOPLAM}[a]'
subprocess.run([FF, '-y', '-v', 'error', '-i', tmpv, *ins, '-filter_complex', fcs, '-map', '0:v', '-map', '[a]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-shortest', OUT], check=True)
os.remove(tmpv); print('✅', OUT)
