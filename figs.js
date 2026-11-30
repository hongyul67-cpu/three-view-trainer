/* ══════════════════════════════════════════════════════════════
   투상도 마스터(3면도 트레이너) — 그림 모음 (그림02 · 2026-09-30)
   공용 그리기 도우미 links/fig.js 를 쓴다. index.html 의 배우기 화면 아래 「그림으로 원리 보기」에 나온다.

   세 그림은 같은 작업방의 「투상도 제3각법 마스터」(tusang-master) figs.js 의
   t-order31 · t-align · t-hidden 을 **복사해 온 것**이다(규칙 4 — 남의 저장소는 고치지 않고 가져다 쓴다).
   한쪽을 고치면 다른 쪽도 같이 고칠 것.

   근거: 기초제도(씨마스 2015) 교과서 Ⅲ-2 정투상도 그리기 91~99쪽
     (2022 개정판(부산 인정)에서는 Ⅲ-2 65~73쪽 — 제1·3각법은 67쪽, 내용은 같다)
     · 제3각법 = 눈 → 투상면 → 물체, 제1각법 = 눈 → 물체 → 투상면(93·95쪽)
   교과서 그림 Ⅲ-6 은 세 치수를 「길이(가로) · 높이 · 너비(안쪽)」 라고 부르고, 이 도구의 글은
   「너비(가로) · 높이 · 안쪽 길이」 라고 부른다. 그림에서는 헷갈리지 않게 **가로 · 높이 · 안쪽** 으로 적었다.
   ══════════════════════════════════════════════════════════════ */
var FIGS = (function () {
  var F = window.FIG;
  if (!F) return {};
  var C = F.C, t = F.t, line = F.line, box = F.box;
  var c30 = Math.cos(Math.PI / 6), s30 = 0.5;

  /* ── 입체: ㄴ자 블록 (가로 W · 안쪽 D · 높이 H, 왼쪽 a 만큼만 높다) ── */
  var W = 4, D = 2.6, H = 3, A = 1.6, H1 = 1.2;
  var PROF = [[0, 0], [W, 0], [W, H1], [A, H1], [A, H], [0, H]];   /* 정면 모양 (x, z) */

  var FILL = { top: C.blueL, front: C.grayL, side: C.grayM };
  function pg(pts, fill, o) {
    o = o || {};
    return F.poly(pts, { close: 1, fill: fill, c: o.c || C.ink, w: o.w || 1.8 });
  }
  /* 투상 방법 하나를 주면 ㄴ자 블록을 그린다. P(x,y,z) → [X,Y] */
  function lblock(P) {
    var s = '';
    function q(x, y, z) { return P(x, y, z); }
    /* 뒤로 가는 면 — 윗면 2개 · 오른쪽을 보는 면 2개 */
    s += pg([q(A, 0, H1), q(A, 0, H), q(A, D, H), q(A, D, H1)], FILL.side);
    s += pg([q(A, 0, H1), q(W, 0, H1), q(W, D, H1), q(A, D, H1)], FILL.top);
    s += pg([q(0, 0, H), q(A, 0, H), q(A, D, H), q(0, D, H)], FILL.top);
    s += pg([q(W, 0, 0), q(W, 0, H1), q(W, D, H1), q(W, D, 0)], FILL.side);
    s += pg(PROF.map(function (p) { return q(p[0], 0, p[1]); }), FILL.front);
    return s;
  }
  function isoP(ox, oy, k) { return function (x, y, z) { return [ox + k * c30 * (x + y), oy + k * s30 * (x - y) - k * z]; }; }
  function oblP(ox, oy, k) { /* 캐비닛도: 경사 45°, 안쪽 길이 1/2 */
    return function (x, y, z) { return [ox + k * x + k * 0.5 * y * 0.7071, oy - k * z - k * 0.5 * y * 0.7071]; };
  }
  function perP(ox, oy, k, vp) { /* 1점 투시: 안쪽으로 갈수록 소점 쪽으로 줄어든다 */
    return function (x, y, z) {
      var fx = ox + k * x, fy = oy - k * z, tt = y / D * 0.34;
      return [fx + (vp[0] - fx) * tt, fy + (vp[1] - fy) * tt];
    };
  }

  /* ── 3면도 한 장씩 (ox,oy = 그 투상도의 왼쪽 아래) ── */
  function vFront(ox, oy, k, o) {
    o = o || {};
    return F.poly(PROF.map(function (p) { return [ox + p[0] * k, oy - p[1] * k]; }), { close: 1, fill: o.fill || '#fff', w: o.w || 2.2 });
  }
  function vTop(ox, oy, k, o) {      /* 아래 변 = 앞쪽 */
    o = o || {};
    return box(ox, oy - D * k, W * k, D * k, { fill: o.fill || '#fff', r: 0, w: o.w || 2.2 }) +
      line(ox + A * k, oy - D * k, ox + A * k, oy, { w: o.w || 2.2 });
  }
  function vRight(ox, oy, k, o) {    /* 왼쪽 변 = 앞쪽 */
    o = o || {};
    return box(ox, oy - H * k, D * k, H * k, { fill: o.fill || '#fff', r: 0, w: o.w || 2.2 }) +
      line(ox, oy - H1 * k, ox + D * k, oy - H1 * k, { w: o.w || 2.2 });
  }
  function vLeft(ox, oy, k, o) {     /* 제1각법의 오른쪽 자리에 오는 것은 좌측면도 — 여기서는 모양 대신 이름만 쓴다 */
    o = o || {};
    return box(ox, oy - H * k, D * k, H * k, { fill: o.fill || '#fff', r: 0, w: o.w || 2.2 });
  }
  function eye(x, y, s) {
    s = s || 1;
    return F.path('M' + (x - 14 * s) + ',' + y + ' Q' + x + ',' + (y - 12 * s) + ' ' + (x + 14 * s) + ',' + y +
      ' Q' + x + ',' + (y + 12 * s) + ' ' + (x - 14 * s) + ',' + y + ' Z', { fill: '#fff', w: 1.8 }) +
      '<circle cx="' + (x + 3 * s) + '" cy="' + y + '" r="' + (5 * s) + '" fill="' + C.ink + '"/>';
  }
  function divider(x, y1, y2) { return line(x, y1, x, y2, { c: C.grayM, w: 1.4, dash: '6 5' }); }
  function ell(cx, cy, rx, ry, o) {
    o = o || {};
    return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry + '" fill="' + (o.fill || 'none') +
      '" stroke="' + (o.c || C.ink) + '" stroke-width="' + (o.w || 2) + '"' + (o.dash ? ' stroke-dasharray="' + o.dash + '"' : '') + '/>';
  }

  return {

  'v-order31': { cards: ['배우기'],
    cap: '투상면의 자리 — 제3각법은 눈과 물체 사이, 제1각법은 물체 뒤. 그래서 배치가 위아래·좌우로 뒤집힌다',
    draw: function () {
      var s = divider(240, 14, 334);
      function scheme(x, third) {
        var out = eye(x + 20, 96);
        var px = third ? x + 92 : x + 186, bx = third ? x + 138 : x + 80;
        out += box(bx, 76, 40, 40, { fill: C.grayM, r: 2, w: 1.6 });
        out += box(px - 4, 50, 8, 92, { fill: C.blueL, c: C.blue, r: 2, w: 1.6 });
        out += F.arrow(x + 38, 96, (third ? px - 8 : bx - 4), 96, { c: C.sub, w: 1.6, head: 9 });
        out += t(x + 20, 132, '눈', { a: 'm', size: 14, b: 1 });
        out += t(bx + 20, 132, '물체', { a: 'm', size: 14, b: 1 });
        out += t(px, 160, '투상면', { a: 'm', size: 14, b: 1, c: C.blue });
        return out;
      }
      s += t(112, 28, '제3각법', { a: 'e', b: 1, size: 17, c: C.blue }) + t(120, 28, '(KS)', { b: 1, size: 17, c: C.blue, ans: 1 });
      s += scheme(14, true);
      s += t(360, 28, '제1각법', { a: 'm', b: 1, size: 17 });
      s += scheme(254, false);
      s += t(120, 186, '눈 → 투상면 → 물체', { a: 'm', b: 1, size: 15, c: C.blue });
      s += t(360, 186, '눈 → 물체 → 투상면', { a: 'm', b: 1, size: 15 });
      /* 배치 비교 */
      function vb(x, y, w, fill, col, name) { return box(x, y, w, 30, { fill: fill, c: col, r: 3, w: 1.6, label: name, size: 13 }); }
      s += vb(58, 262, 66, C.blueL, C.blue, '정면도') + vb(58, 224, 66, C.greenL, C.green, '평면도') + vb(132, 262, 78, C.orangeL, C.orange, '우측면도');
      s += vb(356, 262, 66, C.blueL, C.blue, '정면도') + vb(356, 300, 66, C.greenL, C.green, '평면도') + vb(270, 262, 78, C.orangeL, C.orange, '우측면도');
      s += t(120, 318, '평면도 위 · 우측면도 오른쪽', { a: 'm', size: 13, c: C.sub, b: 1 });
      s += t(360, 222, '평면도 아래 · 우측면도 왼쪽', { a: 'm', size: 13, c: C.sub, b: 1 });
      return F.svg(480, 346, s);
    } },

  'v-align': { cards: ['배우기'],
    cap: '세 투상도는 치수를 나눠 갖는다 — 정면도·평면도는 가로, 정면도·우측면도는 높이, 평면도·우측면도는 안쪽 길이가 같다',
    draw: function () {
      var k = 26, fx = 62, fy = 262, gap = 24;
      var ty = fy - H * k - gap, rx = fx + W * k + gap, s = '';
      /* 연결선 */
      [fx, fx + W * k].forEach(function (x) { s += line(x, ty + 6, x, fy - H * k - 4, { c: C.line, w: 1, dash: '4 4' }); });
      [fy, fy - H * k].forEach(function (y) { s += line(fx + W * k + 4, y, rx - 4, y, { c: C.line, w: 1, dash: '4 4' }); });
      s += vTop(fx, ty, k) + vFront(fx, fy, k) + vRight(rx, fy, k);
      /* 가로 */
      s += F.dim(fx, ty - D * k, fx + W * k, ty - D * k, '가로', { off: 16, c: C.blue, ans: 1 });
      s += F.dim(fx, fy, fx + W * k, fy, '가로', { off: 18, side: -1, c: C.blue, ans: 1 });
      /* 높이 */
      s += F.dim(fx, fy - H * k, fx, fy, '높이', { off: 18, c: C.green, ans: 1 });
      s += F.dim(rx + D * k, fy - H * k, rx + D * k, fy, '높이', { off: 18, side: -1, c: C.green, ans: 1 });
      /* 안쪽 */
      s += F.dim(fx, ty - D * k, fx, ty, '안쪽', { off: 18, c: C.orange, ans: 1 });
      s += F.dim(rx, fy - H * k, rx + D * k, fy - H * k, '안쪽', { off: 16, c: C.orange, ans: 1 });
      s += t(fx + W * k / 2, ty - D * k / 2, '평면도', { a: 'm', size: 13, c: C.sub });
      s += t(fx + W * k * 0.62, fy - H1 * k / 2, '정면도', { a: 'm', size: 13, c: C.sub });
      s += t(rx + D * k / 2, fy - H1 * k / 2, '우측면도', { a: 'm', size: 13, c: C.sub });
      var lx = 330;
      s += t(lx, 44, '정면도 = 평면도', { size: 14, b: 1 }) + t(lx, 64, '→ 가로가 같다', { size: 14, b: 1, c: C.blue, ans: 1 });
      s += t(lx, 100, '정면도 = 우측면도', { size: 14, b: 1 }) + t(lx, 120, '→ 높이가 같다', { size: 14, b: 1, c: C.green, ans: 1 });
      s += t(lx, 156, '평면도 = 우측면도', { size: 14, b: 1 }) + t(lx, 176, '→ 안쪽 길이가 같다', { size: 14, b: 1, c: C.orange, ans: 1 });
      s += t(lx, 300, '- - 연결선', { size: 13, c: C.sub });
      return F.svg(480, 316, s);
    } },

  'v-hidden': { cards: ['배우기'],
    cap: '숨은선 — 앞쪽이 높고 뒤쪽이 낮으면, 뒤쪽 모서리는 앞에서 가려진다. 가려진 모서리는 파선으로 그린다',
    draw: function () {
      /* 앞은 높고(0~d1) 뒤는 낮은(d1~DD) 블록 — 오른쪽에서 보면 계단 */
      var WW = 3.4, DD = 3.4, d1 = 1.3, HH = 2.4, h1 = 0.9, P = isoP(70, 180, 24), s = '';
      function q(x, y, z) { return P(x, y, z); }
      s += pg([q(0, d1, h1), q(WW, d1, h1), q(WW, DD, h1), q(0, DD, h1)], FILL.top);
      s += pg([q(0, 0, HH), q(WW, 0, HH), q(WW, d1, HH), q(0, d1, HH)], FILL.top);
      s += pg([q(0, 0, 0), q(WW, 0, 0), q(WW, 0, HH), q(0, 0, HH)], FILL.front);
      s += pg([q(WW, 0, 0), q(WW, 0, HH), q(WW, d1, HH), q(WW, d1, h1), q(WW, DD, h1), q(WW, DD, 0)], FILL.side);
      /* 가려지는 모서리를 비쳐 보이게(빨간 파선) */
      s += F.poly([q(0, d1, h1), q(WW, d1, h1)], { c: C.red, w: 2, dash: '6 4' });
      var e1 = q(WW * 0.35, d1, h1);
      s += F.callout(e1[0], e1[1], 96, 44, '가려지는 모서리', { a: 's', size: 14, c: C.red, tc: C.red, b: 1 });
      var f0 = q(WW * 0.4, 0, HH * 0.4);
      s += F.arrow(f0[0] - 48, f0[1] + 42, f0[0] - 6, f0[1] + 8, { c: C.blue, w: 2.4 }) + t(f0[0] - 60, f0[1] + 50, '앞', { a: 'm', b: 1, c: C.blue });
      /* 정면도 */
      var k = 30, vx = 318, vy = 214;
      s += box(vx, vy - HH * k, WW * k, HH * k, { fill: '#fff', r: 0, w: 2.2 });
      s += line(vx, vy - h1 * k, vx + WW * k, vy - h1 * k, { c: C.ink, w: 1.6, dash: 'hidden' });
      s += t(vx + WW * k / 2, vy + 22, '정면도', { a: 'm', b: 1 });
      s += F.callout(vx + WW * k * 0.7, vy - h1 * k, 440, 80, '숨은선 (파선)', { a: 'e', size: 14, c: C.red, tc: C.red, b: 1, ans: 1 });
      return F.svg(480, 250, s);
    } }

  };
})();
