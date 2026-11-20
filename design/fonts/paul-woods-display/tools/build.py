import sys, numpy as np, cv2
from PIL import Image, ImageDraw
from scipy import ndimage as ndi
from fontTools.fontBuilder import FontBuilder
from fontTools.pens.ttGlyphPen import TTGlyphPen
from fontTools.ttLib.tables._g_l_y_f import GlyphCoordinates

ALPHA, NUMS, OUTDIR = sys.argv[1], sys.argv[2], sys.argv[3]
UPM, CAP = 1000, 700
UP = 4      # upsample factor for smoothing
STEP = 7    # contour sampling step (in upsampled px)


def load(path):
    im = np.asarray(Image.open(path).convert('RGB')).astype(int)
    cyan = (im[..., 2] - im[..., 0] > 70)
    cyan = ndi.binary_closing(cyan, iterations=1)
    white = ~cyan
    lab, n = ndi.label(white)
    border = set(np.unique(np.concatenate([lab[0], lab[-1], lab[:, 0], lab[:, -1]]))) | {0}
    comps = []
    for i, sl in enumerate(ndi.find_objects(lab), 1):
        if i in border:
            continue
        m = (lab[sl] == i)
        sz = int(m.sum())
        if sz < 60:
            continue
        ys, xs = np.nonzero(m)
        # brightness of the region's core (eroded, to avoid anti-aliased edges)
        core = ndi.binary_erosion(m, iterations=2)
        if core.sum() < 5:
            core = m
        bright = float(im[sl][core].mean())
        comps.append(dict(id=i, sl=sl, size=sz, bright=bright, cy=ys.mean() + sl[0].start, cx=xs.mean() + sl[1].start,
                          y0=sl[0].start, y1=sl[0].stop, x0=sl[1].start, x1=sl[1].stop))
    return im, lab, comps


def slant_of(lab, comp):
    m = lab[comp['sl']] == comp['id']
    ys, xs = [], []
    for y in range(m.shape[0]):
        row = np.nonzero(m[y])[0]
        if len(row):
            ys.append(y)
            xs.append(row.mean())
    return -np.polyfit(ys, xs, 1)[0]


def rows_of(comps, bands):
    rows = [[] for _ in bands]
    for c in comps:
        for ri, (a, b) in enumerate(bands):
            if a <= c['cy'] < b:
                rows[ri].append(c)
                break
    return rows


def dx(c, k, ymid):
    return c['cx'] + (c['cy'] - ymid) * k


def in_counter(lab, c, row, min_size):
    for s in row:
        if s is c or s['size'] < min_size:
            continue
        if not (s['y0'] <= c['cy'] < s['y1'] and s['x0'] <= c['cx'] < s['x1']):
            continue
        m = lab[s['sl']] == s['id']
        filled = ndi.binary_fill_holes(m)
        yy, xx = int(c['cy']) - s['y0'], int(c['cx']) - s['x0']
        if filled[yy, xx] and not m[yy, xx]:
            return True
    return False


def group_seeds(lab, row, n, k):
    ymid = np.mean([c['cy'] for c in row])
    seeds = sorted(sorted(row, key=lambda c: -c['size'])[:n], key=lambda c: dx(c, k, ymid))
    groups = [[s] for s in seeds]
    for c in row:
        if c in seeds or c['size'] < 120 or in_counter(lab, c, row, 1500):
            continue
        j = int(np.argmin([abs(dx(c, k, ymid) - dx(s, k, ymid)) for s in seeds]))
        groups[j].append(c)
    return groups


def group_gaps(row, k, gap):
    ymid = np.mean([c['cy'] for c in row])
    items = []
    for c in row:
        a = c['x0'] + (c['y1'] - ymid) * k
        b = c['x1'] + (c['y0'] - ymid) * k
        items.append((min(a, b), max(a, b), c))
    items.sort(key=lambda t: t[0])
    groups, cur, curmax = [], None, None
    for a, b, c in items:
        if cur is not None and a - curmax < gap:
            cur.append(c)
            curmax = max(curmax, b)
        else:
            cur = [c]
            groups.append(cur)
            curmax = b
    return groups


def group_mask(lab, group, close=3):
    y0 = min(c['y0'] for c in group) - 10
    y1 = max(c['y1'] for c in group) + 10
    x0 = min(c['x0'] for c in group) - 10
    x1 = max(c['x1'] for c in group) + 10
    m = np.isin(lab[y0:y1, x0:x1], [c['id'] for c in group])
    if len(group) > 1 and close:
        m = ndi.binary_closing(m, structure=np.ones((3, 3)), iterations=close)
    return m, x0, y0


def trace(mask):
    f = cv2.resize(mask.astype(np.float32), (mask.shape[1] * UP, mask.shape[0] * UP),
                   interpolation=cv2.INTER_LINEAR)
    f = cv2.GaussianBlur(f, (0, 0), 1.6 * UP)
    b = (f > 0.5).astype(np.uint8)
    cs, _ = cv2.findContours(b, cv2.RETR_CCOMP, cv2.CHAIN_APPROX_NONE)
    out = []
    for c in cs:
        c = c[:, 0, :].astype(float)
        if len(c) < 24 or cv2.contourArea(c.astype(np.float32)) < (6 * UP) ** 2:
            continue
        out.append(c[::STEP] / UP)
    return out


def signed_area(p):
    x, y = p[:, 0], p[:, 1]
    return 0.5 * np.sum(x * np.roll(y, -1) - np.roll(x, -1) * y)


glyphs = {}


def add_glyph(ch, mask, x0, y0, baseline, scale):
    fc = []
    for p in trace(mask):
        X = (p[:, 0] + x0) * scale
        Y = (baseline - (p[:, 1] + y0)) * scale
        fc.append(np.stack([X, Y], 1))
    glyphs[ch] = fc


rng = np.random.default_rng(1)

# ---------- alphabet ----------
im, lab, comps = load(ALPHA)
comps = [c for c in comps if c['bright'] >= 251]   # drop grey background trapped between letters
rowsA = ["ABCDEFGHIJKLM", "NOPQRSTUVWXYZ", "abcdefghijklm", "nopqrstuvwxyz"]
R = rows_of(comps, [(0, 230), (230, 430), (430, 640), (640, 9999)])
k = 0.3
for _ in range(2):
    groupsA = [group_seeds(lab, row, len(rowsA[ri]), k) for ri, row in enumerate(R)]
    k = slant_of(lab, groupsA[0][8][0])   # the letter I
print('slant k', round(k, 3))
debug = Image.fromarray(np.uint8(im)).convert('RGB')
D = ImageDraw.Draw(debug)
for ri, groups in enumerate(groupsA):
    baseline = float(np.median([max(c['y1'] for c in g) for g in groups]))
    if ri == 0:
        capA = baseline - float(np.median([min(c['y0'] for c in g) for g in groups]))
        scaleA = CAP / capA
    for ch, g in zip(rowsA[ri], groups):
        col = tuple(int(v) for v in rng.integers(0, 200, 3))
        for c in g:
            D.rectangle([c['x0'], c['y0'], c['x1'], c['y1']], outline=col, width=2)
        D.text((g[0]['x0'] + 4, g[0]['y0'] + 4), ch, fill=(255, 0, 0))
        m, x0, y0 = group_mask(lab, g)
        add_glyph(ch, m, x0, y0, baseline, scaleA)
debug.save(OUTDIR + '/debug_alpha.png')
print('capA px', capA)

# ---------- numbers & punctuation ----------
im2, lab2, comps2 = load(NUMS)
rowsN = ["0123456789", ".,:;!?'\"", "-–—()[]/", "&+=%@#£©"]
R2 = rows_of(comps2, [(0, 250), (250, 460), (460, 680), (680, 9999)])
debug2 = Image.fromarray(np.uint8(im2)).convert('RGB')
D2 = ImageDraw.Draw(debug2)
groupsN = []
for ri, row in enumerate(R2):
    keep = [c for c in row if c['size'] > 1000 or not in_counter(lab2, c, row, 0)]
    gs = group_gaps(keep, k, 35)
    print('row', ri, 'groups', len(gs), 'expected', len(rowsN[ri]))
    groupsN.append(gs)
capN = None
for ri, groups in enumerate(groupsN):
    if len(groups) != len(rowsN[ri]):
        print('SKIP row', ri)
        continue
    gb = [(min(c['y0'] for c in g), max(c['y1'] for c in g)) for g in groups]
    if ri == 0:
        baseline = float(np.median([b for _, b in gb]))
        capN = baseline - float(np.median([t for t, _ in gb]))
        scaleN = CAP / capN
    elif ri == 1:
        baseline = gb[0][1]
    elif ri == 2:
        t, b = gb[3]
        baseline = (t + b) / 2 + 0.40 * capN
    else:
        baseline = float(np.median([b for _, b in gb]))
    for ch, g in zip(rowsN[ri], groups):
        col = tuple(int(v) for v in rng.integers(0, 200, 3))
        for c in g:
            D2.rectangle([c['x0'], c['y0'], c['x1'], c['y1']], outline=col, width=2)
        D2.text((g[0]['x0'] + 4, g[0]['y0'] + 4), ch if ch.isascii() else '?', fill=(255, 0, 0))
        m, x0, y0 = group_mask(lab2, g, close=0)
        add_glyph(ch, m, x0, y0, baseline, scaleN)
debug2.save(OUTDIR + '/debug_nums.png')
print('capN px', capN)

# ---------- build font ----------
SB = 55
KF = k   # slant (font x per unit y)
order = ['.notdef', 'space']
cmap = {0x20: 'space', 0xA0: 'space'}
glyf, hmtx = {}, {}
pen = TTGlyphPen(None)
pen.moveTo((50, 0)); pen.lineTo((50, 700)); pen.lineTo((450, 700)); pen.lineTo((450, 0)); pen.closePath()
glyf['.notdef'] = pen.glyph(); hmtx['.notdef'] = (500, 50)
glyf['space'] = TTGlyphPen(None).glyph(); hmtx['space'] = (300, 0)

for ch, cons in glyphs.items():
    if not cons:
        print('EMPTY', ch)
        continue
    gname = 'uni%04X' % ord(ch)
    allpts = np.concatenate(cons)
    # space letters by their upright (de-slanted) shape so italics sit evenly
    xd = allpts[:, 0] - KF * allpts[:, 1]
    xmin = xd.min()
    xmax_d = xd.max()
    polys = []
    for p in cons:
        p = p.copy()
        p[:, 0] += SB - xmin
        polys.append(np.round(p))
    # orientation: outer contours clockwise (y-up), holes counter-clockwise
    fixed = []
    for i, p in enumerate(polys):
        depth = sum(1 for j, q in enumerate(polys)
                    if i != j and cv2.pointPolygonTest(q.astype(np.float32), (float(p[0][0]), float(p[0][1])), False) > 0)
        cw = signed_area(p) < 0
        if cw != (depth % 2 == 0):
            p = p[::-1]
        fixed.append(p)
    pen = TTGlyphPen(None)
    for p in fixed:
        pen.qCurveTo(*[(int(a), int(b)) for a, b in p], None)
        pen.closePath()
    glyf[gname] = pen.glyph()
    lsb = int(round(min(p[:, 0].min() for p in fixed)))
    hmtx[gname] = (int(round(xmax_d - xmin + 2 * SB)), lsb)
    order.append(gname)
    cmap[ord(ch)] = gname

for u, src in [(0x2019, "'"), (0x2018, "'"), (0x201C, '"'), (0x201D, '"'), (0x2010, '-'), (0x2011, '-')]:
    cmap[u] = 'uni%04X' % ord(src)

fb = FontBuilder(UPM, isTTF=True)
fb.setupGlyphOrder(order)
fb.setupCharacterMap(cmap)
fb.setupGlyf(glyf)
fb.setupHorizontalMetrics(hmtx)
fb.setupHorizontalHeader(ascent=950, descent=-250)
fam = 'Paul Woods Display'
fb.setupNameTable({'familyName': fam, 'styleName': 'Regular', 'uniqueFontIdentifier': fam + ' 1.0',
                   'fullName': fam, 'psName': 'PaulWoodsDisplay-Regular', 'version': 'Version 1.000'})
fb.setupOS2(sTypoAscender=950, sTypoDescender=-250, sTypoLineGap=0, usWinAscent=1000, usWinDescent=300,
            sxHeight=int(CAP * 0.8), sCapHeight=CAP, achVendID='NONE', fsType=0)
fb.setupPost()
fb.font.save(OUTDIR + '/PaulWoodsDisplay.ttf')
fb.font.flavor = 'woff2'
fb.font.save(OUTDIR + '/PaulWoodsDisplay.woff2')
print('glyphs', len(order))
