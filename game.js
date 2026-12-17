/* 梦幻棉花娃娃 · 换装小屋
 * 画布坐标：950 x 1100（与素体 PNG 对齐）。所有矢量单品在 translate(0,100) 的坐标系里绘制。
 */
(function () {
  'use strict';
  const A = window.ASSETS;
  const W = 950, H = 1100;
  let uid = 0;

  /* ---------------- 小工具 ---------------- */
  const $ = s => document.querySelector(s);
  const T = inner => `<g transform="translate(0,100)">${inner}</g>`;
  const svgWrap = inner => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">${inner}</svg>`;
  const uniq = s => { const p = 'u' + (++uid) + '_'; return s.replace(/ID_/g, p); };

  function star5(cx, cy, r, fill, rot = 0) {
    let d = '';
    for (let i = 0; i < 10; i++) {
      const a = Math.PI / 5 * i - Math.PI / 2 + rot;
      const rr = i % 2 ? r * 0.45 : r;
      d += (i ? 'L' : 'M') + (cx + Math.cos(a) * rr).toFixed(1) + ',' + (cy + Math.sin(a) * rr).toFixed(1);
    }
    return `<path d="${d}Z" fill="${fill}"/>`;
  }
  function heart(cx, cy, s, fill, extra = '') {
    return `<path transform="translate(${cx},${cy}) scale(${s})" d="M0,4 C-2,-2 -10,-2 -10,4 C-10,9 -4,12 0,16 C4,12 10,9 10,4 C10,-2 2,-2 0,4Z" fill="${fill}" ${extra}/>`;
  }
  function blossom(cx, cy, r, fill, center = '#ffd36e') {
    let s = '';
    for (let i = 0; i < 5; i++) {
      const a = Math.PI * 2 / 5 * i - Math.PI / 2;
      s += `<ellipse cx="${(cx + Math.cos(a) * r * 0.55).toFixed(1)}" cy="${(cy + Math.sin(a) * r * 0.55).toFixed(1)}" rx="${r * 0.48}" ry="${r * 0.36}" transform="rotate(${(a * 180 / Math.PI + 90).toFixed(1)} ${(cx + Math.cos(a) * r * 0.55).toFixed(1)} ${(cy + Math.sin(a) * r * 0.55).toFixed(1)})" fill="${fill}"/>`;
    }
    return s + `<circle cx="${cx}" cy="${cy}" r="${r * 0.22}" fill="${center}"/>`;
  }
  function strawberry(x, y, s, rot = 0) {
    return `<g transform="translate(${x},${y}) rotate(${rot}) scale(${s})">
      <path d="M0,-6 C14,-9 23,3 13,17 C9,23 3,28 0,30 C-3,28 -9,23 -13,17 C-23,3 -14,-9 0,-6Z" fill="#ff5c7f" stroke="#e8436a" stroke-width="1.2"/>
      <g fill="#ffe7a6"><circle cx="-6" cy="4" r="1.4"/><circle cx="5" cy="3" r="1.4"/><circle cx="0" cy="11" r="1.4"/><circle cx="-7" cy="15" r="1.3"/><circle cx="7" cy="14" r="1.3"/><circle cx="0" cy="21" r="1.2"/></g>
      <path d="M0,-6 L-10,-12 L-4,-5 L-8,-1 L0,-4 L8,-1 L4,-5 L10,-12Z" fill="#62c98a"/>
      <ellipse cx="-6" cy="0" rx="3" ry="5" fill="#fff" opacity=".45"/>
    </g>`;
  }
  const chinY = x => 773.75 - Math.pow((x - 472.5) / 152.5, 2) * 11.25;
  const domeY = x => 330 - 300 * Math.sqrt(Math.max(0, 1 - Math.pow((x - 471) / 447, 2)));
  function scallop(topY, botY, tl, tr, bl, br, n, fill, stroke) {
    const r = (br - bl) / n / 2;
    let d = `M${tl},${topY} L${tr},${topY} L${br},${botY} `;
    for (let i = n - 1; i >= 0; i--) { const x = bl + i * 2 * r; d += `A${r},${r * 0.9} 0 0 1 ${x.toFixed(1)},${botY} `; }
    return `<path d="${d}Z" fill="${fill}" stroke="${stroke}" stroke-width="3" stroke-linejoin="round"/>`;
  }

  /* ---------------- 数据 ---------------- */
  const HAIR_COLORS = [
    { id: 'brown', name: '栗子棕', hex: '#5e4a42' },
    { id: 'milktea', name: '奶茶色', hex: '#aa8062' },
    { id: 'pink', name: '樱花粉', hex: '#e88cac' },
    { id: 'lavender', name: '薰衣草', hex: '#a082cc' },
    { id: 'blue', name: '雾霾蓝', hex: '#7696cc' },
    { id: 'gold', name: '奶油金', hex: '#deb468' },
    { id: 'black', name: '墨玉黑', hex: '#2e262a' }
  ];
  const hairHex = id => HAIR_COLORS.find(c => c.id === id).hex;

  const HAIR_STYLES = [
    { id: 'bun', name: '侧边丸子' },
    { id: 'double', name: '双丸子头' },
    { id: 'bob', name: '蘑菇短发' },
    { id: 'long', name: '长发披肩' },
    { id: 'twin', name: '甜心双马尾' },
    { id: 'pony', name: '元气高马尾' },
    { id: 'braids', name: '田园麻花辫' },
    { id: 'curls', name: '公主大卷发' },
    { id: 'catbun', name: '猫耳发髻' },
    { id: 'ahoge', name: '呆毛短发' },
    { id: 'ahogebun', name: '呆毛丸子' },
    { id: 'hime', name: '公主切长发' },
    { id: 'topbun', name: '头顶丸子' },
    { id: 'sidepony', name: '俏皮侧马尾' },
    { id: 'horns', name: '小羊角发髻' },
    { id: 'curlytwin', name: '泡泡双马尾' },
    { id: 'bigbraid', name: '温柔侧麻花' }
  ];
  const mirrorX = d => d.replace(/(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?)/g, (m, x, y) => `${942 - +x},${y}`);
  function bow(x, y, s, c) {
    return `<g transform="translate(${x},${y}) scale(${s})"><path d="M0,0 C-18,-20 -42,-16 -40,2 C-38,20 -16,18 0,0 C16,18 38,20 40,2 C42,-16 18,-20 0,0Z" fill="${c}" stroke="rgba(0,0,0,.15)" stroke-width="3"/><circle r="9" fill="${c}" stroke="rgba(0,0,0,.15)" stroke-width="3"/><ellipse cx="-22" cy="-4" rx="7" ry="4" fill="#fff" opacity=".5"/></g>`;
  }
  function hairBackSVG(st, hx) {
    const shine = 'fill="none" stroke="rgba(255,255,255,.22)" stroke-width="10" stroke-linecap="round"';
    const shade = 'stroke="rgba(40,20,20,.28)" stroke-width="5"';
    if (st === 'twin') {
      const L = 'M96,340 C24,420 12,560 40,700 C58,790 30,850 58,905 C104,866 134,790 124,690 C114,580 152,450 176,380 Z';
      return [L, mirrorX(L)].map(d => `<path d="${d}" fill="${hx}" ${shade}/>`).join('') +
        `<path d="M66,470 C52,560 56,640 70,720" ${shine}/><path d="M876,470 C890,560 886,640 872,720" ${shine}/>`;
    }
    if (st === 'pony') {
      return `<path d="M720,120 C870,40 948,170 936,320 C928,440 900,540 936,650 C866,612 842,500 846,390 C850,290 816,210 740,180 Z" fill="${hx}" ${shade}/>
        <path d="M880,180 C910,260 900,360 884,450" ${shine}/>`;
    }
    if (st === 'braids') {
      let g = '';
      [150, 792].forEach(cx => {
        for (let i = 0; i < 9; i++) { const y = 470 + i * 48, dx = (i % 2 ? 8 : -8); g += `<ellipse cx="${cx + dx}" cy="${y}" rx="${44 - i}" ry="34" fill="${hx}" ${shade}/><path d="M${cx + dx - 18},${y - 8} Q${cx + dx},${y - 20} ${cx + dx + 18},${y - 8}" fill="none" stroke="rgba(255,255,255,.25)" stroke-width="5" stroke-linecap="round"/>`; }
        g += `<path d="M${cx - 16},905 L${cx - 26},960 L${cx},940 L${cx + 26},960 L${cx + 16},905 Z" fill="${hx}" ${shade}/>`;
      });
      return g;
    }
    if (st === 'curls') {
      let g = `<path d="M64,400 C40,600 60,800 100,900 L842,900 C882,800 902,600 878,400 Z" fill="${hx}"/>`;
      const pts = [[70, 520], [56, 620], [62, 720], [84, 815], [130, 890], [196, 925], [262, 905], [872, 520], [886, 620], [880, 720], [858, 815], [812, 890], [746, 925], [680, 905]];
      pts.forEach(p => { g += `<circle cx="${p[0]}" cy="${p[1]}" r="52" fill="${hx}"/><path d="M${p[0] - 26},${p[1] + 6} A28,28 0 0 1 ${p[0] + 24},${p[1] - 10}" fill="none" stroke="rgba(255,255,255,.22)" stroke-width="7" stroke-linecap="round"/>`; });
      return g;
    }
    if (st === 'hime') {
      return `<path d="M64,400 C44,600 50,780 64,906 L878,906 C892,780 898,600 878,400 Z" fill="${hx}"/><path d="M60,380 L172,380 L172,740 L66,740 C58,620 56,480 60,380Z M882,380 L770,380 L770,740 L876,740 C884,620 886,480 882,380Z" fill="${hx}" stroke="rgba(0,0,0,.12)" stroke-width="4"/><path d="M110,520 C100,680 104,800 112,890 M832,520 C842,680 838,800 830,890" ${shine}/>`;
    }
    if (st === 'topbun') {
      return `<circle cx="471" cy="34" r="82" fill="${hx}" ${shade}/><path d="M420,10 A56,56 0 0 1 500,-26" ${shine}/><path d="M430,40 Q471,0 512,40 M440,64 Q471,30 502,64" fill="none" stroke="rgba(0,0,0,.12)" stroke-width="4"/>`;
    }
    if (st === 'sidepony') {
      const d = mirrorX('M720,120 C870,40 948,170 936,320 C928,440 900,540 936,650 C866,612 842,500 846,390 C850,290 816,210 740,180 Z');
      return `<path d="${d}" fill="${hx}" ${shade}/><path d="M62,180 C32,260 42,360 58,450" ${shine}/>`;
    }
    if (st === 'horns') {
      return [[176, 140], [766, 140]].map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="72" fill="${hx}" ${shade}/><path d="M${p[0] - 50},${p[1] - 10} Q${p[0]},${p[1] - 70} ${p[0] + 50},${p[1] - 10} M${p[0] - 46},${p[1] + 20} Q${p[0]},${p[1] - 36} ${p[0] + 46},${p[1] + 20}" fill="none" stroke="rgba(0,0,0,.13)" stroke-width="5"/><path d="M${p[0] - 40},${p[1] - 30} A48,48 0 0 1 ${p[0] + 10},${p[1] - 58}" ${shine}/>`).join('');
    }
    if (st === 'curlytwin') {
      let g = '';
      [[100, 1], [842, -1]].forEach(([x0, dir]) => {
        [[0, 400, 46], [-18, 470, 50], [6, 545, 52], [-14, 620, 50], [8, 690, 46], [-6, 755, 40], [6, 810, 32]].forEach(([dx, y, r]) => {
          const x = x0 + dx * dir; g += `<circle cx="${x}" cy="${y}" r="${r}" fill="${hx}" ${shade}/><path d="M${x - r * .5},${y - r * .2} A${r * .55},${r * .55} 0 0 1 ${x + r * .4},${y - r * .5}" fill="none" stroke="rgba(255,255,255,.25)" stroke-width="6" stroke-linecap="round"/>`;
        });
      });
      return g;
    }
    if (st === 'bigbraid') {
      let g = '';
      for (let i = 0; i < 10; i++) { const y = 430 + i * 50, x = 806 + (i % 2 ? 12 : -12) - i * 2; g += `<ellipse cx="${x}" cy="${y}" rx="${54 - i * 1.5}" ry="38" fill="${hx}" ${shade}/><path d="M${x - 24},${y - 10} Q${x},${y - 26} ${x + 24},${y - 10}" fill="none" stroke="rgba(255,255,255,.25)" stroke-width="6" stroke-linecap="round"/>`; }
      return g + `<path d="M770,920 L756,985 L790,962 L822,985 L808,920 Z" fill="${hx}" ${shade}/>`;
    }
    if (st === 'catbun') {
      const L = 'M170,230 C150,120 176,20 226,-14 C300,14 384,90 414,170 Z';
      const I = 'M208,180 C200,110 214,54 236,34 C280,60 334,110 360,160 Z';
      return [L, mirrorX(L)].map(d => `<path d="${d}" fill="${hx}" ${shade} stroke-linejoin="round"/>`).join('') +
        [I, mirrorX(I)].map(d => `<path d="${d}" fill="#ffc4d8" opacity=".85"/>`).join('');
    }
    return '';
  }
  function hairTopSVG(st, hx) {
    if (st === 'twin') return bow(118, 372, 1.8, '#ff8fb3') + bow(824, 372, 1.8, '#ff8fb3');
    if (st === 'pony') return `<ellipse cx="748" cy="150" rx="36" ry="46" transform="rotate(35 748 150)" fill="#ff8fb3" stroke="rgba(0,0,0,.15)" stroke-width="3"/>${heart(748, 150, 1.2, '#fff')}`;
    if (st === 'braids') return bow(150, 900, 1.1, '#ffd36e') + bow(792, 900, 1.1, '#ffd36e');
    if (st === 'catbun') return bow(471, 40, 1.3, '#ff8fb3');
    if (st === 'hime_unused') return `<path d="M64,380 L150,380 L150,660 L74,660 C66,560 62,460 64,380Z M878,380 L792,380 L792,660 L868,660 C876,560 880,460 878,380Z" fill="${hx}" stroke="rgba(0,0,0,.12)" stroke-width="4"/><path d="M96,420 L96,630 M846,420 L846,630" stroke="rgba(255,255,255,.22)" stroke-width="8" stroke-linecap="round"/>`;
    if (st === 'topbun') return `<path d="M400,70 Q471,92 542,70" fill="none" stroke="#ff8fb3" stroke-width="14" stroke-linecap="round"/>${heart(471, 66, 1.1, '#fff')}`;
    if (st === 'sidepony') return `<ellipse cx="194" cy="150" rx="36" ry="46" transform="rotate(-35 194 150)" fill="#9ad7ff" stroke="rgba(0,0,0,.15)" stroke-width="3"/>${star5(194, 152, 14, '#fff')}`;
    if (st === 'horns') return `<path d="M120,190 Q176,214 232,190 M710,190 Q766,214 822,190" fill="none" stroke="#ffd36e" stroke-width="10" stroke-linecap="round"/>`;
    if (st === 'curlytwin') return bow(112, 360, 1.7, '#ff8fb3') + bow(830, 360, 1.7, '#ff8fb3');
    if (st === 'bigbraid') return bow(800, 912, 1.2, '#ff8fb3');
    if (st === 'ahoge' || st === 'ahogebun') return `<path transform="translate(-500,-90) scale(2)" d="M462,64 C436,22 470,2 506,10 C540,18 548,48 526,58 C540,34 512,26 494,34 C476,42 480,56 488,70 Z" fill="${hx}" stroke="rgba(0,0,0,.18)" stroke-width="4" stroke-linejoin="round"/>`;
    return '';
  }

  /* 衣服：fit = 贴身部分（按身体轮廓遮罩），over = 外露部分 */
  const OUTFITS = [
    { id: 'none', name: '不穿外套', fit: '', over: '' },
    {
      id: 'hoodie', name: '草莓卫衣',
      fit: `<defs><linearGradient id="ID_h" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffc4d6"/><stop offset="1" stop-color="#ffa9c3"/></linearGradient></defs>
        <rect x="0" y="755" width="950" height="175" fill="url(#ID_h)"/>
        <rect x="0" y="905" width="950" height="26" fill="#ff93b5"/>
        ${Array.from({ length: 30 }, (_, i) => `<line x1="${300 + i * 12}" y1="908" x2="${300 + i * 12}" y2="929" stroke="#ff7fa7" stroke-width="2"/>`).join('')}
        <rect x="240" y="842" width="100" height="24" fill="#ff93b5"/><rect x="605" y="842" width="100" height="24" fill="#ff93b5"/>`,
      over: `<path d="M332,768 Q472,806 612,768" fill="none" stroke="#ff93b5" stroke-width="22" stroke-linecap="round"/>
        <path d="M332,768 Q472,806 612,768" fill="none" stroke="#ffc4d6" stroke-width="8" stroke-linecap="round"/>
        <path d="M446,792 L442,826" stroke="#fff" stroke-width="4" stroke-linecap="round"/><circle cx="442" cy="829" r="5" fill="#fff"/>
        <path d="M498,792 L502,826" stroke="#fff" stroke-width="4" stroke-linecap="round"/><circle cx="502" cy="829" r="5" fill="#fff"/>
        ${strawberry(472, 858, 1.25)}`
    },
    {
      id: 'overall', name: '甜心背带裙',
      fit: `<rect x="404" y="790" width="137" height="82" rx="12" fill="#ff8fb3"/>${heart(472, 818, 1.6, '#fff', 'opacity=".9"')}`,
      over: `<defs><pattern id="ID_d" width="26" height="26" patternUnits="userSpaceOnUse"><rect width="26" height="26" fill="#ff8fb3"/><circle cx="7" cy="7" r="3.2" fill="#fff"/><circle cx="20" cy="20" r="3.2" fill="#fff"/></pattern></defs>
        <path d="M340,860 L605,860 L642,934 Q472,954 303,934 Z" fill="url(#ID_d)" stroke="#f0709e" stroke-width="3"/>
        ${Array.from({ length: 13 }, (_, i) => `<circle cx="${312 + i * 27}" cy="${936 + Math.sin(i / 12 * Math.PI) * 9}" r="9" fill="#fff" stroke="#f7b2cb" stroke-width="2"/>`).join('')}
        <path d="M418,776 L421,864 M527,776 L524,864" stroke="#ff8fb3" stroke-width="15" stroke-linecap="round"/>
        <circle cx="421" cy="803" r="7" fill="#ffd36e" stroke="#e9a93a" stroke-width="2"/><circle cx="524" cy="803" r="7" fill="#ffd36e" stroke="#e9a93a" stroke-width="2"/>
        <ellipse cx="440" cy="786" rx="38" ry="15" fill="#fff" stroke="#f7a8c4" stroke-width="3"/>
        <ellipse cx="505" cy="786" rx="38" ry="15" fill="#fff" stroke="#f7a8c4" stroke-width="3"/>`
    },
    {
      id: 'sailor', name: '学院水手服',
      fit: `<rect x="0" y="755" width="950" height="200" fill="#fbfcff"/>
        <rect x="240" y="842" width="100" height="24" fill="#3b4a8c"/><rect x="605" y="842" width="100" height="24" fill="#3b4a8c"/>
        <rect x="240" y="849" width="100" height="4" fill="#fff"/><rect x="605" y="849" width="100" height="4" fill="#fff"/>`,
      over: `<path d="M338,770 Q472,800 607,770 L574,812 L472,862 L370,812 Z" fill="#3b4a8c" stroke="#2c386f" stroke-width="3" stroke-linejoin="round"/>
        <path d="M360,782 Q472,808 585,782 L560,806 L472,848 L384,806 Z" fill="none" stroke="#fff" stroke-width="4" stroke-linejoin="round"/>
        <path d="M345,882 L600,882 L630,940 Q472,952 315,940 Z" fill="#3b4a8c" stroke="#2c386f" stroke-width="3"/>
        ${Array.from({ length: 9 }, (_, i) => { const t = (i + 1) / 10; return `<line x1="${345 + 255 * t}" y1="884" x2="${315 + 315 * t}" y2="942" stroke="#2c386f" stroke-width="2.5"/>`; }).join('')}
        <path d="M472,852 L428,830 L434,876 Z M472,852 L516,830 L510,876 Z" fill="#ff4f6d" stroke="#d93855" stroke-width="2" stroke-linejoin="round"/>
        <path d="M466,858 L452,900 L467,892 Z M478,858 L492,900 L477,892 Z" fill="#ff4f6d" stroke="#d93855" stroke-width="2" stroke-linejoin="round"/>
        <circle cx="472" cy="853" r="10" fill="#ff6f86" stroke="#d93855" stroke-width="2"/>`
    },
    {
      id: 'princess', name: '星星公主裙',
      fit: `<defs><linearGradient id="ID_p" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#dccdff"/><stop offset="1" stop-color="#bba3ff"/></linearGradient></defs>
        <rect x="0" y="755" width="950" height="122" fill="url(#ID_p)"/>
        <ellipse cx="310" cy="800" rx="50" ry="32" fill="#ece4ff"/><ellipse cx="634" cy="800" rx="50" ry="32" fill="#ece4ff"/>
        ${star5(472, 815, 14, '#fff6c2')}`,
      over: `${scallop(866, 948, 335, 610, 286, 658, 8, '#d3c1ff', '#b8a2f2')}
        ${scallop(866, 928, 345, 600, 312, 632, 7, '#f1eaff', '#cdbcff')}
        ${star5(360, 905, 9, '#ffd36e')}${star5(420, 892, 7, '#ffd36e')}${star5(505, 912, 9, '#ffd36e')}${star5(575, 894, 7, '#ffd36e')}${star5(612, 922, 8, '#ffd36e')}${star5(330, 932, 7, '#ffd36e')}
        <rect x="338" y="857" width="268" height="15" rx="7" fill="#ff9ec4"/>
        <path d="M472,864 C452,846 436,852 440,866 C444,880 460,874 472,864 C484,874 500,880 504,866 C508,852 492,846 472,864Z" fill="#ff9ec4" stroke="#f07aa8" stroke-width="2"/>
        <circle cx="472" cy="864" r="6" fill="#ffd36e"/>`
    },
    {
      id: 'bear', name: '小熊连体衣',
      fit: `<rect x="0" y="755" width="950" height="250" fill="#c99b76"/>
        <ellipse cx="472" cy="880" rx="74" ry="54" fill="#f3dcc4"/>
        <ellipse cx="402" cy="950" rx="28" ry="12" fill="#f3dcc4"/><ellipse cx="542" cy="950" rx="28" ry="12" fill="#f3dcc4"/>
        <ellipse cx="300" cy="842" rx="20" ry="13" fill="#f3dcc4"/><ellipse cx="645" cy="842" rx="20" ry="13" fill="#f3dcc4"/>`,
      over: `<path d="M334,770 Q472,804 610,770" fill="none" stroke="#a87a58" stroke-width="12" stroke-linecap="round"/>
        ${heart(472, 866, 1.5, '#ff9cb8')}`
    },
    {
      id: 'kimono', name: '樱花和服',
      fit: `<rect x="0" y="755" width="950" height="250" fill="#ffc6d9"/>
        ${[[360, 800], [585, 805], [420, 905], [540, 915], [305, 830], [640, 828], [470, 945]].map(p => blossom(p[0], p[1], 20, '#fff', '#ff8fb3')).join('')}
        <rect x="0" y="848" width="950" height="36" fill="#ff6f91"/>
        <rect x="0" y="862" width="950" height="6" fill="#ffd36e"/>`,
      over: `<path d="M388,770 L472,850 L556,770" fill="none" stroke="#fff" stroke-width="18" stroke-linejoin="round" stroke-linecap="round"/>
        <path d="M404,772 L472,836 L540,772" fill="none" stroke="#e94e77" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>
        ${blossom(560, 866, 16, '#fff', '#ffd36e')}`
    }
    ,{
      id: 'xmas', name: '圣诞小斗篷',
      fit: `<rect x="0" y="755" width="950" height="190" fill="#e8475f"/>`,
      over: `<path d="M318,772 Q472,802 626,772 L684,900 Q472,944 260,900 Z" fill="#e8475f" stroke="#c93349" stroke-width="3" stroke-linejoin="round"/>
        <path d="M372,800 L360,900 M572,800 L584,900" stroke="#c93349" stroke-width="3" opacity=".5"/>
        <path d="M262,902 Q472,944 682,902" fill="none" stroke="#fff" stroke-width="24" stroke-linecap="round"/>
        <path d="M262,902 Q472,944 682,902" fill="none" stroke="#f1e6ec" stroke-width="24" stroke-linecap="round" stroke-dasharray="2 18"/>
        <path d="M326,772 Q472,806 618,772" fill="none" stroke="#fff" stroke-width="28" stroke-linecap="round"/>
        <path d="M455,800 L448,836 M489,800 L496,836" stroke="#fff" stroke-width="5" stroke-linecap="round"/><circle cx="447" cy="842" r="11" fill="#fff"/><circle cx="497" cy="842" r="11" fill="#fff"/>
        <g transform="translate(570,800)"><path d="M0,0 C-10,-22 -36,-18 -40,-6 C-28,-6 -24,4 0,0Z M0,0 C10,-22 36,-18 40,-6 C28,-6 24,4 0,0Z" fill="#3fae6a"/><circle cx="-5" cy="2" r="7" fill="#e8304b"/><circle cx="6" cy="5" r="7" fill="#e8304b"/><circle cx="0" cy="-6" r="7" fill="#e8304b"/></g>`
    },
    {
      id: 'duck', name: '小黄鸭雨衣',
      fit: `<rect x="0" y="755" width="950" height="180" fill="#ffd84d"/>
        <rect x="0" y="912" width="950" height="22" fill="#f6c330"/>
        <rect x="240" y="842" width="100" height="24" fill="#f6c330"/><rect x="605" y="842" width="100" height="24" fill="#f6c330"/>
        <path d="M380,880 Q400,890 420,880 M525,880 Q545,890 565,880" fill="none" stroke="#e0a91f" stroke-width="4" stroke-linecap="round"/>`,
      over: `<path d="M330,770 Q472,804 614,770" fill="none" stroke="#f2b92c" stroke-width="20" stroke-linecap="round"/>
        <line x1="472" y1="792" x2="472" y2="930" stroke="#e0a91f" stroke-width="3"/>
        <g fill="#fff3b8" stroke="#e0a91f" stroke-width="3"><circle cx="458" cy="815" r="7"/><circle cx="458" cy="850" r="7"/><circle cx="458" cy="885" r="7"/></g>
        <g transform="translate(540,832)"><ellipse cx="0" cy="10" rx="24" ry="16" fill="#fff6c2" stroke="#e0a91f" stroke-width="2.5"/><circle cx="-8" cy="-8" r="13" fill="#fff6c2" stroke="#e0a91f" stroke-width="2.5"/><path d="M-20,-8 L-30,-4 L-20,0Z" fill="#ff9a3c"/><circle cx="-11" cy="-11" r="2.2" fill="#5a3b2e"/></g>`
    },
    {
      id: 'denim', name: '牛仔背带裤',
      fit: `<defs><pattern id="ID_s" width="20" height="20" patternUnits="userSpaceOnUse"><rect width="20" height="20" fill="#fff"/><rect width="20" height="9" fill="#ffc6d9"/></pattern></defs>
        <rect x="0" y="755" width="950" height="110" fill="url(#ID_s)"/>
        <rect x="0" y="858" width="950" height="150" fill="#7aa3dc"/>
        <line x1="472" y1="905" x2="472" y2="1000" stroke="#5c86c2" stroke-width="4"/>
        <path d="M360,880 L360,940 M585,880 L585,940" stroke="#a9c6ee" stroke-width="3" stroke-dasharray="7 6"/>
        <rect x="0" y="935" width="950" height="12" fill="#a9c6ee"/>`,
      over: `<rect x="410" y="798" width="125" height="72" rx="10" fill="#7aa3dc" stroke="#5c86c2" stroke-width="3"/>
        <rect x="440" y="815" width="64" height="34" rx="6" fill="none" stroke="#a9c6ee" stroke-width="3" stroke-dasharray="6 5"/>
        ${heart(472, 822, 1.1, '#ff8fb3')}
        <path d="M420,776 L422,808 M524,776 L522,808" stroke="#7aa3dc" stroke-width="15" stroke-linecap="round"/>
        <circle cx="422" cy="806" r="7" fill="#ffd36e" stroke="#e9a93a" stroke-width="2"/><circle cx="522" cy="806" r="7" fill="#ffd36e" stroke="#e9a93a" stroke-width="2"/>`
    },
    {
      id: 'knit', name: '奶油针织衫',
      fit: `<rect x="0" y="755" width="950" height="178" fill="#fff0da"/>
        ${[392, 432, 512, 552].map(x => `<path d="M${x},790 ${Array.from({ length: 7 }, (_, k) => `q12,8 0,16`).join(' ')}" fill="none" stroke="#efd6b3" stroke-width="6" stroke-linecap="round"/>`).join('')}
        <rect x="0" y="908" width="950" height="26" fill="#f6e2c4"/>
        ${Array.from({ length: 30 }, (_, k) => `<line x1="${300 + k * 12}" y1="911" x2="${300 + k * 12}" y2="932" stroke="#ead0aa" stroke-width="2.5"/>`).join('')}
        <rect x="240" y="842" width="100" height="24" fill="#f6e2c4"/><rect x="605" y="842" width="100" height="24" fill="#f6e2c4"/>`,
      over: `<path d="M330,768 Q472,806 614,768" fill="none" stroke="#f6e2c4" stroke-width="30" stroke-linecap="round"/>
        ${Array.from({ length: 13 }, (_, k) => { const x = 352 + k * 20; return `<line x1="${x}" y1="${chinY(x) - 10}" x2="${x}" y2="${chinY(x) + 16}" stroke="#ead0aa" stroke-width="2.5"/>`; }).join('')}
        <g transform="translate(472,858)"><rect x="-22" y="-20" width="44" height="40" rx="10" fill="#ffb3c8" stroke="#ff8fb3" stroke-width="3" stroke-dasharray="5 4"/>${heart(0, -6, 1.1, '#fff')}</g>`
    },
    {
      id: 'magic', name: '魔法少女裙',
      fit: `<rect x="0" y="755" width="950" height="122" fill="#ffe3ef"/>
        <ellipse cx="310" cy="800" rx="50" ry="32" fill="#fff"/><ellipse cx="634" cy="800" rx="50" ry="32" fill="#fff"/>
        <rect x="240" y="842" width="100" height="24" fill="#ff9ec4"/><rect x="605" y="842" width="100" height="24" fill="#ff9ec4"/>`,
      over: `${scallop(866, 946, 335, 610, 290, 654, 8, '#fff', '#f5c3d6')}
        ${scallop(866, 930, 340, 605, 304, 640, 7, '#ff9ec4', '#f07aa8')}
        ${star5(352, 912, 8, '#fff')}${star5(472, 915, 8, '#fff')}${star5(590, 912, 8, '#fff')}
        <path d="M336,770 Q472,800 608,770 L580,800 Q472,824 364,800 Z" fill="#fff" stroke="#f07aa8" stroke-width="3" stroke-linejoin="round"/>
        <path d="M472,838 C440,804 404,816 412,842 C420,866 452,856 472,838 C492,856 524,866 532,842 C540,816 504,804 472,838Z" fill="#ff5c8a" stroke="#d93d6c" stroke-width="3"/>
        <path d="M462,846 L446,884 L462,878 Z M482,846 L498,884 L482,878 Z" fill="#ff5c8a" stroke="#d93d6c" stroke-width="2.5" stroke-linejoin="round"/>
        ${star5(472, 840, 15, '#ffd36e')}<circle cx="468" cy="834" r="3" fill="#fff"/>`
    }
    ,{
      id: 'bunnysuit', name: '兔兔连体衣',
      fit: `<rect x="0" y="755" width="950" height="250" fill="#fffafc"/>
        <ellipse cx="472" cy="884" rx="70" ry="52" fill="#ffd6e6"/>
        <ellipse cx="402" cy="950" rx="28" ry="12" fill="#ffc4d8"/><ellipse cx="542" cy="950" rx="28" ry="12" fill="#ffc4d8"/>
        <ellipse cx="300" cy="842" rx="20" ry="13" fill="#ffc4d8"/><ellipse cx="645" cy="842" rx="20" ry="13" fill="#ffc4d8"/>`,
      over: `<path d="M334,770 Q472,804 610,770" fill="none" stroke="#ffc4d8" stroke-width="12" stroke-linecap="round"/>
        <g transform="translate(472,880)"><ellipse cx="-10" cy="-30" rx="7" ry="20" fill="#fff" stroke="#ff9ec4" stroke-width="3" transform="rotate(-12 -10 -30)"/><ellipse cx="10" cy="-30" rx="7" ry="20" fill="#fff" stroke="#ff9ec4" stroke-width="3" transform="rotate(12 10 -30)"/><circle r="20" fill="#fff" stroke="#ff9ec4" stroke-width="3"/><circle cx="-7" cy="-2" r="2.5" fill="#5a3b2e"/><circle cx="7" cy="-2" r="2.5" fill="#5a3b2e"/><path d="M-3,5 Q0,8 3,5" fill="none" stroke="#ff7eaa" stroke-width="2"/></g>
        <circle cx="610" cy="930" r="18" fill="#fff" stroke="#f2d2de" stroke-width="3"/>`
    },
    {
      id: 'kitty', name: '小猫卫衣',
      fit: `<rect x="0" y="755" width="950" height="175" fill="#d9d4e6"/>
        <rect x="0" y="905" width="950" height="26" fill="#c4bdd6"/>
        <rect x="240" y="842" width="100" height="24" fill="#c4bdd6"/><rect x="605" y="842" width="100" height="24" fill="#c4bdd6"/>
        <g fill="#c4bdd6"><path d="M352,810 L392,806 M352,830 L392,826 M552,806 L592,810 M552,826 L592,830" stroke="#bdb5d0" stroke-width="5" stroke-linecap="round"/></g>`,
      over: `<path d="M332,768 Q472,806 612,768" fill="none" stroke="#c4bdd6" stroke-width="20" stroke-linecap="round"/>
        <g transform="translate(472,856)"><path d="M-40,-18 L-34,-48 L-14,-30 Z M40,-18 L34,-48 L14,-30 Z" fill="#fff" stroke="#9d93b8" stroke-width="3" stroke-linejoin="round"/>
        <ellipse rx="42" ry="34" fill="#fff" stroke="#9d93b8" stroke-width="3"/><circle cx="-14" cy="-4" r="4" fill="#4a3f5c"/><circle cx="14" cy="-4" r="4" fill="#4a3f5c"/>
        <path d="M-4,6 L4,6 L0,10Z" fill="#ff8fb3"/><path d="M-8,14 Q-4,18 0,13 Q4,18 8,14" fill="none" stroke="#4a3f5c" stroke-width="2"/>
        <ellipse cx="-24" cy="10" rx="7" ry="4" fill="#ffc4d8"/><ellipse cx="24" cy="10" rx="7" ry="4" fill="#ffc4d8"/></g>`
    },
    {
      id: 'cake', name: '草莓蛋糕裙',
      fit: `<rect x="0" y="755" width="950" height="122" fill="#fff6e8"/>
        <rect x="0" y="790" width="950" height="14" fill="#ffc4d8"/>
        <ellipse cx="310" cy="800" rx="50" ry="32" fill="#ffd6e6"/><ellipse cx="634" cy="800" rx="50" ry="32" fill="#ffd6e6"/>`,
      over: `${scallop(866, 950, 335, 610, 288, 656, 8, '#ffb3cb', '#f08fb0')}
        ${scallop(866, 930, 340, 605, 304, 640, 7, '#fff3df', '#efd3ad')}
        ${scallop(866, 902, 345, 600, 322, 622, 6, '#ffd6e6', '#f2a9c4')}
        ${strawberry(400, 878, 0.9, -10)}${strawberry(472, 884, 0.9)}${strawberry(544, 878, 0.9, 10)}
        <g fill="#fff">${[360, 430, 510, 585].map(x => `<circle cx="${x}" cy="922" r="4"/>`).join('')}</g>
        <path d="M336,770 Q472,804 608,770" fill="none" stroke="#fff" stroke-width="16" stroke-linecap="round" stroke-dasharray="1 20"/>`
    },
    {
      id: 'pajama', name: '云朵睡衣',
      fit: `<defs><pattern id="ID_c" width="60" height="50" patternUnits="userSpaceOnUse"><rect width="60" height="50" fill="#cfe9ff"/><g fill="#fff"><circle cx="14" cy="16" r="7"/><circle cx="22" cy="12" r="8"/><circle cx="30" cy="16" r="6"/><rect x="10" y="15" width="24" height="7" rx="3.5"/></g>${star5(46, 38, 5, '#ffe58a')}</pattern></defs>
        <rect x="0" y="755" width="950" height="250" fill="url(#ID_c)"/>
        <rect x="240" y="842" width="100" height="24" fill="#a9d4fa"/><rect x="605" y="842" width="100" height="24" fill="#a9d4fa"/><rect x="0" y="935" width="950" height="14" fill="#a9d4fa"/>`,
      over: `<path d="M340,772 Q400,786 420,806 L472,836 L524,806 Q544,786 604,772" fill="none" stroke="#a9d4fa" stroke-width="14" stroke-linejoin="round" stroke-linecap="round"/>
        <g fill="#fff" stroke="#8fc3f0" stroke-width="2.5"><circle cx="472" cy="858" r="7"/><circle cx="472" cy="888" r="7"/></g>
        <g transform="translate(560,840)"><path d="M0,-18 A18,18 0 1,0 14,10 A14,14 0 1,1 0,-18Z" fill="#ffe58a" stroke="#e9bf45" stroke-width="2"/></g>`
    },
    {
      id: 'dino', name: '小恐龙连体衣',
      fit: `<rect x="0" y="755" width="950" height="250" fill="#9fdcae"/>
        <ellipse cx="472" cy="884" rx="66" ry="56" fill="#f3f7c9"/>
        ${[850, 870, 890, 910].map(y => `<path d="M418,${y} Q472,${y + 8} 526,${y}" fill="none" stroke="#dbe3a3" stroke-width="3"/>`).join('')}
        <ellipse cx="402" cy="950" rx="28" ry="12" fill="#7cc690"/><ellipse cx="542" cy="950" rx="28" ry="12" fill="#7cc690"/>
        ${[[300, 820], [640, 820], [380, 800], [570, 800]].map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="9" fill="#7cc690"/>`).join('')}`,
      over: `<path d="M334,770 Q472,804 610,770" fill="none" stroke="#7cc690" stroke-width="12" stroke-linecap="round"/>
        ${[[624, 880], [636, 905], [628, 930]].map(p => `<path d="M${p[0] - 6},${p[1] - 12} L${p[0] + 22},${p[1]} L${p[0] - 6},${p[1] + 12} Z" fill="#ffb3cb" stroke="#f08fb0" stroke-width="2.5" stroke-linejoin="round"/>`).join('')}`
    },
    {
      id: 'bee', name: '小蜜蜂背心',
      fit: `<rect x="0" y="755" width="950" height="180" fill="#ffd84d"/>
        ${[800, 846, 892].map(y => `<rect x="0" y="${y}" width="950" height="20" fill="#5b4636"/>`).join('')}`,
      over: `
        <path d="M334,770 Q472,804 610,770" fill="none" stroke="#5b4636" stroke-width="10" stroke-linecap="round"/>
        ${heart(472, 822, 1.2, '#ff8fb3')}`,
      back: `<g><ellipse cx="250" cy="800" rx="62" ry="40" fill="#e6f6ff" stroke="#9fd2f0" stroke-width="3" opacity=".92" transform="rotate(-25 250 800)"/><ellipse cx="266" cy="850" rx="40" ry="26" fill="#e6f6ff" stroke="#9fd2f0" stroke-width="3" opacity=".92" transform="rotate(20 266 850)"/><ellipse cx="694" cy="800" rx="62" ry="40" fill="#e6f6ff" stroke="#9fd2f0" stroke-width="3" opacity=".92" transform="rotate(25 694 800)"/><ellipse cx="678" cy="850" rx="40" ry="26" fill="#e6f6ff" stroke="#9fd2f0" stroke-width="3" opacity=".92" transform="rotate(-20 678 850)"/></g>`
    },
    {
      id: 'melon', name: '西瓜夏日裙',
      fit: `<rect x="0" y="755" width="950" height="120" fill="#dff7e6"/>
        <rect x="0" y="755" width="950" height="120" fill="none"/>
        ${[[380, 800], [470, 820], [560, 800]].map(p => `<ellipse cx="${p[0]}" cy="${p[1]}" rx="4" ry="6" fill="#ffa5b9"/>`).join('')}`,
      over: `<path d="M340,864 L605,864 L648,930 Q472,960 296,930 Z" fill="#ff6f86" stroke="#e8526b" stroke-width="3"/>
        <path d="M296,930 Q472,960 648,930" fill="none" stroke="#fff" stroke-width="8"/>
        <path d="M296,940 Q472,970 648,940" fill="none" stroke="#5cc27e" stroke-width="14" stroke-linecap="round"/>
        ${[[360, 890], [420, 905], [470, 885], [525, 905], [585, 890], [400, 925], [545, 925]].map(p => `<ellipse cx="${p[0]}" cy="${p[1]}" rx="4" ry="7" fill="#3b2b2b"/>`).join('')}
        <path d="M418,776 L421,866 M527,776 L524,866" stroke="#5cc27e" stroke-width="12" stroke-linecap="round"/>`
    },
    {
      id: 'cherry', name: '樱桃吊带裙',
      fit: `<rect x="0" y="790" width="950" height="90" fill="#ffd6e6"/>`,
      over: `<defs><pattern id="ID_q" width="44" height="44" patternUnits="userSpaceOnUse"><rect width="44" height="44" fill="#fff4f8"/><path d="M12,10 Q16,4 22,2 M16,10 Q20,6 22,2" stroke="#5cc27e" stroke-width="2" fill="none"/><circle cx="11" cy="14" r="5" fill="#ff4f6d"/><circle cx="18" cy="14" r="5" fill="#ff4f6d"/><circle cx="34" cy="34" r="3" fill="#ffc4d8"/></pattern></defs>
        <path d="M352,792 Q472,812 592,792 L600,866 L644,936 Q472,960 300,936 L344,866 Z" fill="url(#ID_q)" stroke="#f08fb0" stroke-width="3" stroke-linejoin="round"/>
        <path d="M352,792 Q472,812 592,792" fill="none" stroke="#ff8fb3" stroke-width="8" stroke-linecap="round"/>
        <path d="M372,792 L360,770 M572,792 L584,770" stroke="#ff8fb3" stroke-width="6" stroke-linecap="round"/>
        <rect x="344" y="858" width="256" height="12" rx="6" fill="#ff8fb3"/>
        <path d="M472,864 C458,852 446,856 448,866 C450,876 462,872 472,864 C482,872 494,876 496,866 C498,856 486,852 472,864Z" fill="#ff4f6d"/>
        ${Array.from({ length: 13 }, (_, i) => `<circle cx="${312 + i * 27}" cy="${940 + Math.sin(i / 12 * Math.PI) * 9}" r="8" fill="#fff" stroke="#f7b2cb" stroke-width="2"/>`).join('')}`
    }
  ];

  /* ================= 衣橱生成器：上衣 / 下装 / 新套装 ================= */
  const shade = (hex, f) => {
    const n = parseInt(hex.slice(1), 16), ch = [n >> 16, (n >> 8) & 255, n & 255];
    return '#' + ch.map(c => Math.max(0, Math.min(255, Math.round(f < 0 ? c * (1 + f) : c + (255 - c) * f)))
      .toString(16).padStart(2, '0')).join('');
  };
  function pat(kind, c, c2, key) {
    const id = 'ID_' + key;
    const P = (w, h, inner) => ({ defs: `<defs><pattern id="${id}" width="${w}" height="${h}" patternUnits="userSpaceOnUse"><rect width="${w}" height="${h}" fill="${c}"/>${inner}</pattern></defs>`, fill: `url(#${id})` });
    switch (kind) {
      case 'stripe': return P(30, 30, `<rect width="30" height="12" fill="${c2}"/>`);
      case 'vstripe': return P(26, 26, `<rect width="10" height="26" fill="${c2}"/>`);
      case 'dot': return P(28, 28, `<circle cx="7" cy="7" r="3.6" fill="${c2}"/><circle cx="21" cy="21" r="3.6" fill="${c2}"/>`);
      case 'gingham': return P(28, 28, `<rect width="14" height="28" fill="${c2}" opacity=".45"/><rect width="28" height="14" fill="${c2}" opacity=".45"/>`);
      case 'plaid': return P(40, 40, `<rect width="12" height="40" fill="${c2}" opacity=".45"/><rect width="40" height="12" fill="${c2}" opacity=".45"/><rect x="26" width="3" height="40" fill="#fff" opacity=".55"/><rect y="26" width="40" height="3" fill="#fff" opacity=".55"/>`);
      case 'heart': return P(40, 40, heart(10, 6, .6, c2) + heart(30, 26, .6, c2));
      case 'star': return P(44, 44, star5(12, 12, 6, c2) + star5(34, 32, 5, c2));
      case 'flower': return P(46, 46, blossom(12, 12, 10, c2) + blossom(35, 34, 9, c2));
      case 'berry': return P(50, 50, strawberry(14, 10, .42) + strawberry(37, 34, .42));
      case 'cloud': return P(56, 46, `<g fill="${c2}"><circle cx="14" cy="16" r="6"/><circle cx="22" cy="12" r="7"/><circle cx="29" cy="16" r="5"/><rect x="10" y="15" width="22" height="6" rx="3"/></g>${star5(44, 36, 4, '#ffe58a')}`);
      case 'cherry': return P(44, 44, `<path d="M12,10 Q16,4 22,2 M16,10 Q20,6 22,2" stroke="#5cc27e" stroke-width="2" fill="none"/><circle cx="11" cy="14" r="5" fill="${c2}"/><circle cx="18" cy="14" r="5" fill="${c2}"/><circle cx="34" cy="34" r="3" fill="${shade(c2, .5)}"/>`);
      case 'knit': return P(24, 20, `<path d="M0,0 L6,10 L12,0 M12,0 L18,10 L24,0 M0,10 L6,20 L12,10 M12,10 L18,20 L24,10" stroke="${c2}" stroke-width="2.4" fill="none" opacity=".7"/>`);
      case 'leopard': return P(54, 50, `<g fill="${c2}">${[[10, 10], [36, 8], [24, 30], [48, 34], [8, 40]].map(q => `<path d="M${q[0] - 6},${q[1]} q2,-7 8,-6 M${q[0] + 6},${q[1] + 2} q-1,6 -7,6" stroke="${c2}" stroke-width="3.2" fill="none" stroke-linecap="round"/><circle cx="${q[0]}" cy="${q[1]}" r="2.8" fill="${shade(c2, .35)}"/>`).join('')}</g>`);
      case 'argyle': return P(40, 56, `<path d="M20,0 L40,28 L20,56 L0,28Z" fill="${c2}"/><path d="M0,0 L40,56 M40,0 L0,56" stroke="#fff" stroke-width="1.6" opacity=".7"/>`);
      case 'hounds': return P(24, 24, `<path d="M0,0 h8 l4,4 v4 h-4 l-4,-4 h-4z M12,12 h8 l4,4 v4 h-4 l-4,-4 h-4z" fill="${c2}"/><rect x="12" y="0" width="6" height="6" fill="${c2}"/><rect x="0" y="12" width="6" height="6" fill="${c2}"/>`);
      case 'checker': return P(32, 32, `<rect width="16" height="16" fill="${c2}"/><rect x="16" y="16" width="16" height="16" fill="${c2}"/>`);
      case 'denim': return P(16, 16, `<path d="M0,16 L16,0 M-4,4 L4,-4 M12,20 L20,12" stroke="${shade(c, -.12)}" stroke-width="2"/><path d="M0,8 L8,0 M8,16 L16,8" stroke="${shade(c, .18)}" stroke-width="1.2"/>`);
      case 'sequin': return P(22, 22, `<circle cx="5" cy="5" r="4" fill="${c2}" opacity=".8"/><circle cx="16" cy="16" r="4" fill="${shade(c2, .4)}" opacity=".9"/><circle cx="4" cy="4" r="1.3" fill="#fff"/><circle cx="15" cy="15" r="1.3" fill="#fff"/>`);
      case 'tweed': return P(20, 20, `<path d="M0,5 h20 M0,15 h20" stroke="${c2}" stroke-width="2.5" stroke-dasharray="4 3"/><path d="M5,0 v20 M15,0 v20" stroke="${shade(c2, .3)}" stroke-width="2" stroke-dasharray="2 4"/>`);
      default: return { defs: '', fill: c };
    }
  }
  /* 时尚小配件 */
  const chainLine = (x1, y1, x2, y2, sag, col = '#e9c45a') => { let s = ''; const n = 14; for (let i = 0; i <= n; i++) { const u = i / n, x = x1 + (x2 - x1) * u, y = y1 + (y2 - y1) * u + Math.sin(u * Math.PI) * sag; s += `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="5.5" ry="3.6" fill="none" stroke="${col}" stroke-width="2.6" transform="rotate(${i % 2 ? 0 : 90} ${x.toFixed(1)} ${y.toFixed(1)})"/>`; } return s; };
  const textPrint = (txt, y, col, size = 30) => `<text x="472" y="${y}" text-anchor="middle" font-family="Arial Black, Arial, sans-serif" font-weight="900" font-size="${size}" fill="${col}" letter-spacing="2">${txt}</text>`;
  /* 胸前小图案 */
  function emblem(kind, x, y, c) {
    switch (kind) {
      case 'heart': return heart(x, y - 14, 1.7, c);
      case 'star': return star5(x, y, 17, c);
      case 'berry': return strawberry(x, y - 12, 1.05);
      case 'cherry': return `<path d="M${x - 6},${y} Q${x - 2},${y - 18} ${x + 8},${y - 22} M${x + 6},${y} Q${x + 6},${y - 14} ${x + 8},${y - 22}" stroke="#5cc27e" stroke-width="3" fill="none"/><circle cx="${x - 7}" cy="${y + 4}" r="8" fill="#ff4f6d"/><circle cx="${x + 7}" cy="${y + 4}" r="8" fill="#ff4f6d"/>`;
      case 'flower': return blossom(x, y, 22, c);
      case 'bunny': return `<g transform="translate(${x},${y})"><ellipse cx="-8" cy="-24" rx="6" ry="16" fill="#fff" stroke="${c}" stroke-width="2.5"/><ellipse cx="8" cy="-24" rx="6" ry="16" fill="#fff" stroke="${c}" stroke-width="2.5"/><circle r="17" fill="#fff" stroke="${c}" stroke-width="2.5"/><circle cx="-6" cy="-2" r="2.4" fill="#5a3b2e"/><circle cx="6" cy="-2" r="2.4" fill="#5a3b2e"/><path d="M-3,5 Q0,8 3,5" stroke="#ff7eaa" stroke-width="2" fill="none"/></g>`;
      case 'bear': return `<g transform="translate(${x},${y})"><circle cx="-14" cy="-14" r="8" fill="#c99b76"/><circle cx="14" cy="-14" r="8" fill="#c99b76"/><circle r="18" fill="#c99b76"/><ellipse cy="5" rx="9" ry="7" fill="#f3dcc4"/><circle cx="-6" cy="-4" r="2.4" fill="#4a3426"/><circle cx="6" cy="-4" r="2.4" fill="#4a3426"/><circle cy="3" r="2.4" fill="#4a3426"/></g>`;
      case 'cat': return `<g transform="translate(${x},${y})"><path d="M-17,-6 L-14,-24 L-4,-15 Z M17,-6 L14,-24 L4,-15 Z" fill="#fff" stroke="${c}" stroke-width="2.5" stroke-linejoin="round"/><ellipse rx="19" ry="15" fill="#fff" stroke="${c}" stroke-width="2.5"/><circle cx="-6" cy="-2" r="2.4" fill="#4a3f5c"/><circle cx="6" cy="-2" r="2.4" fill="#4a3f5c"/><path d="M-2,4 L2,4 L0,6Z" fill="#ff8fb3"/></g>`;
      case 'cloud': return `<g fill="#fff" stroke="${c}" stroke-width="2.5"><path d="M${x - 22},${y + 8} a10,10 0 0 1 4,-18 a13,13 0 0 1 24,-4 a10,10 0 0 1 16,10 a8,8 0 0 1 -2,12 Z"/></g>`;
      case 'moon': return `<path transform="translate(${x},${y})" d="M0,-18 A18,18 0 1,0 14,10 A14,14 0 1,1 0,-18Z" fill="#ffe58a" stroke="#e9bf45" stroke-width="2"/>`;
      case 'lemon': return `<g transform="translate(${x},${y})"><ellipse rx="19" ry="14" fill="#ffe14d" stroke="#e8c42a" stroke-width="2"/><path d="M-3,-14 Q4,-24 12,-20 Q6,-14 -3,-14Z" fill="#62c98a"/></g>`;
      case 'peach': return `<g transform="translate(${x},${y})"><path d="M0,-14 C16,-20 24,0 12,14 C6,20 -6,20 -12,14 C-24,0 -16,-20 0,-14Z" fill="#ffb3a1" stroke="#f08f7a" stroke-width="2"/><path d="M0,-14 Q-2,0 2,16" stroke="#f08f7a" stroke-width="2" fill="none"/><path d="M0,-14 Q8,-26 18,-20 Q10,-12 0,-14Z" fill="#62c98a"/></g>`;
      case 'bow': return `<path transform="translate(${x},${y - 8})" d="M0,0 C-18,-16 -30,-10 -28,2 C-26,14 -14,12 0,0 C14,12 26,14 28,2 C30,-10 18,-16 0,0Z" fill="${c}" stroke="${shade(c, -.2)}" stroke-width="2"/><circle cx="${x}" cy="${y - 8}" r="6" fill="${shade(c, -.15)}"/>`;
      case 'paw': return `<g fill="${c}"><ellipse cx="${x}" cy="${y + 4}" rx="11" ry="9"/><circle cx="${x - 12}" cy="${y - 8}" r="4.5"/><circle cx="${x - 4}" cy="${y - 13}" r="4.5"/><circle cx="${x + 4}" cy="${y - 13}" r="4.5"/><circle cx="${x + 12}" cy="${y - 8}" r="4.5"/></g>`;
      case 'carrot': return `<g transform="translate(${x},${y}) rotate(20)"><path d="M-7,-12 L7,-12 L0,18Z" fill="#ff9a3c"/><path d="M-4,-12 L-8,-22 M0,-12 L0,-24 M4,-12 L8,-22" stroke="#62c98a" stroke-width="3.5" stroke-linecap="round"/></g>`;
      case 'clover': return `<g fill="${c}">${[[-7, -7], [7, -7], [-7, 7], [7, 7]].map(p => `<circle cx="${x + p[0]}" cy="${y + p[1] - 4}" r="8"/>`).join('')}<path d="M${x},${y + 4} q2,10 8,16" stroke="${c}" stroke-width="3" fill="none"/></g>`;
      case 'icecream': return `<g transform="translate(${x},${y})"><path d="M-12,0 L12,0 L0,24Z" fill="#f2c27b" stroke="#d9a35a" stroke-width="2"/><circle cy="-6" r="13" fill="#ffb3cb"/><circle cx="4" cy="-20" r="5" fill="#ff4f6d"/></g>`;
      default: return '';
    }
  }
  const NECK = 'M332,768 Q472,806 612,768';
  /* 上衣：fit = 贴身（按身体遮罩），over = 领口、装饰 */
  function makeTop(o) {
    const k = o.key, c = o.c, c2 = o.c2 || shade(c, .55), tr = o.trim || shade(c, -.18);
    const p = pat(o.pat, c, c2, k);
    const hem = o.crop ? 872 : 902;
    let fit = p.defs + `<rect x="0" y="750" width="950" height="${hem - 750}" fill="${p.fill}"/>`;
    // 袖口：贴着小爪子的一圈
    fit += `<ellipse cx="300" cy="817" rx="57" ry="53" fill="none" stroke="${tr}" stroke-width="12"/><ellipse cx="640" cy="817" rx="57" ry="53" fill="none" stroke="${tr}" stroke-width="12"/>`;
    if (o.rib !== false) fit += `<rect x="0" y="${hem - 15}" width="950" height="15" fill="${tr}"/>` + (o.rib === 'line' ? Array.from({ length: 24 }, (_, i) => `<line x1="${336 + i * 12}" y1="${hem - 13}" x2="${336 + i * 12}" y2="${hem - 2}" stroke="${shade(tr, -.15)}" stroke-width="2"/>`).join('') : '');
    if (o.cable) fit += [404, 540].map(x => `<path d="M${x},790 ${Array.from({ length: 6 }, (_, i) => `q8,7 0,14 q-8,7 0,0`).join(' ')}" fill="none" stroke="${shade(c, -.12)}" stroke-width="4"/>`).join('');
    if (o.open) fit += `<rect x="462" y="780" width="20" height="${hem - 780}" fill="${o.inner || '#fff'}"/><line x1="462" y1="780" x2="462" y2="${hem}" stroke="${tr}" stroke-width="5"/><line x1="482" y1="780" x2="482" y2="${hem}" stroke="${tr}" stroke-width="5"/>`;
    let over = '';
    switch (o.neck) {
      case 'crew': over += `<path d="${NECK}" fill="none" stroke="${tr}" stroke-width="14" stroke-linecap="round"/>`; break;
      case 'hood': over += `<path d="${NECK}" fill="none" stroke="${tr}" stroke-width="24" stroke-linecap="round"/><path d="${NECK}" fill="none" stroke="${c}" stroke-width="9" stroke-linecap="round"/><path d="M446,792 L442,824 M498,792 L502,824" stroke="#fff" stroke-width="4" stroke-linecap="round"/><circle cx="442" cy="827" r="5" fill="#fff"/><circle cx="502" cy="827" r="5" fill="#fff"/>`; break;
      case 'collar': over += `<ellipse cx="438" cy="786" rx="40" ry="16" fill="${o.collarC || '#fff'}" stroke="${shade(o.collarC || '#ffd6e6', -.2)}" stroke-width="3"/><ellipse cx="506" cy="786" rx="40" ry="16" fill="${o.collarC || '#fff'}" stroke="${shade(o.collarC || '#ffd6e6', -.2)}" stroke-width="3"/>`; break;
      case 'v': over += `<path d="M380,772 L472,836 L564,772" fill="none" stroke="${tr}" stroke-width="12" stroke-linejoin="round" stroke-linecap="round"/>`; break;
      case 'sailor': over += `<path d="M338,770 Q472,800 607,770 L574,812 L472,858 L370,812 Z" fill="${o.collarC || '#3b4a8c'}" stroke="${shade(o.collarC || '#3b4a8c', -.2)}" stroke-width="3" stroke-linejoin="round"/><path d="M362,782 Q472,806 583,782 L558,805 L472,846 L386,805 Z" fill="none" stroke="#fff" stroke-width="4" stroke-linejoin="round"/>`; break;
      case 'turtle': over += `<path d="M340,764 Q472,800 604,764" fill="none" stroke="${tr}" stroke-width="26" stroke-linecap="round"/>` + Array.from({ length: 11 }, (_, i) => `<line x1="${372 + i * 20}" y1="${772 + Math.sin(i / 10 * Math.PI) * 14}" x2="${372 + i * 20}" y2="${790 + Math.sin(i / 10 * Math.PI) * 14}" stroke="${shade(tr, -.15)}" stroke-width="2.5"/>`).join(''); break;
      case 'frill': over += Array.from({ length: 10 }, (_, i) => { const x = 352 + i * 27; return `<circle cx="${x}" cy="${774 + Math.sin(i / 9 * Math.PI) * 22}" r="13" fill="#fff" stroke="${shade(c, -.15)}" stroke-width="2"/>`; }).join(''); break;
    }
    if (o.buttons) over += [826, 856].map(y => `<circle cx="472" cy="${y}" r="6" fill="${o.buttons}" stroke="${shade(o.buttons, -.25)}" stroke-width="2"/>`).join('');
    if (o.tie) over += emblem('bow', 472, 812, o.tie);
    if (o.emb) over += emblem(o.emb, o.embX || 472, o.embY || 848, o.embC || tr);
    if (o.lapel) { // 西装 / 夹克：敞开的翻领 + 内搭
      fit += `<path d="M420,776 L472,${o.crop ? 872 : 888} L524,776 Z" fill="${o.inner || '#ffffff'}"/>`;
      over += `<path d="M352,772 L420,776 L462,860 L430,836 L408,844 Z" fill="${shade(c, -.1)}" stroke="${shade(c, -.3)}" stroke-width="3" stroke-linejoin="round"/><path d="M592,772 L524,776 L482,860 L514,836 L536,844 Z" fill="${shade(c, -.1)}" stroke="${shade(c, -.3)}" stroke-width="3" stroke-linejoin="round"/>` + (o.btn2 ? `<circle cx="452" cy="874" r="6" fill="${o.btn2}"/><circle cx="492" cy="874" r="6" fill="${o.btn2}"/>` : '');
    }
    if (o.zip) over += `<line x1="472" y1="792" x2="472" y2="${hem - 4}" stroke="${o.zip}" stroke-width="5" stroke-dasharray="4 3"/><rect x="465" y="800" width="14" height="22" rx="4" fill="${o.zip}"/>`;
    if (o.quilt) fit += Array.from({ length: 4 }, (_, i) => `<path d="M0,${804 + i * 24} H950" stroke="${shade(c, -.14)}" stroke-width="4"/>`).join('');
    if (o.corset) over += `<path d="M446,800 L498,${hem - 10}" stroke="${shade(c, -.35)}" stroke-width="0"/>` + Array.from({ length: 4 }, (_, i) => { const y = 806 + i * 20; return `<path d="M456,${y} L488,${y + 16} M488,${y} L456,${y + 16}" stroke="${o.corset}" stroke-width="3.5" stroke-linecap="round"/>`; }).join('') + `<path d="M472,${hem - 18} l-14,18 M472,${hem - 18} l14,18" stroke="${o.corset}" stroke-width="3.5" stroke-linecap="round"/>`;
    if (o.offsh) { over += `<path d="M330,786 Q472,812 614,786" fill="none" stroke="${o.offsh}" stroke-width="22" stroke-linecap="round"/>` + Array.from({ length: 12 }, (_, i) => `<path d="M${346 + i * 23},${798 + Math.sin(i / 11 * Math.PI) * 14} q11,14 22,0" fill="none" stroke="${shade(o.offsh, -.18)}" stroke-width="2.5"/>`).join(''); fit = fit.replace('y="750"', 'y="790"'); }
    if (o.print) over += textPrint(o.print, o.printY || 862, o.printC || '#fff', o.printS || 30);
    if (o.necklace) over += chainLine(400, 784, 544, 784, 34, o.necklace) + heart(472, 812, .9, o.necklace);
    if (o.belt2) over += `<rect x="334" y="${hem - 20}" width="276" height="12" fill="${o.belt2}"/><rect x="460" y="${hem - 24}" width="24" height="20" rx="3" fill="none" stroke="#e9c45a" stroke-width="3.5"/>`;
    if (o.strap) { fit = p.defs + `<rect x="350" y="792" width="244" height="${hem - 792}" rx="18" fill="${p.fill}"/><rect x="350" y="${hem - 15}" width="244" height="15" fill="${tr}"/>`; over = `<path d="M384,800 L376,770 M560,800 L568,770" stroke="${tr}" stroke-width="8" stroke-linecap="round"/>` + (o.emb ? emblem(o.emb, 472, 842, o.embC || tr) : '') + `<path d="M352,796 Q472,814 592,796" fill="none" stroke="${tr}" stroke-width="7" stroke-linecap="round"/>`; }
    return { fit, over };
  }
  /* 下装 */
  function makeBottom(o) {
    const k = o.key, c = o.c, c2 = o.c2 || shade(c, .55), tr = o.trim || shade(c, -.2);
    const p = pat(o.pat, c, c2, k);
    let fit = '', over = '', front = '';
    const waist = `<rect x="332" y="860" width="280" height="15" rx="7" fill="${tr}"/>`;
    switch (o.kind) {
      case 'skirt': case 'pleat': {
        const hem = o.long ? 960 : 940, flare = o.long ? 44 : 38;
        over += p.defs + `<path d="M338,866 L606,866 L${606 + flare},${hem} Q472,${hem + 16} ${338 - flare},${hem} Z" fill="${p.fill}" stroke="${tr}" stroke-width="3" stroke-linejoin="round"/>`;
        if (o.kind === 'pleat') over += Array.from({ length: 9 }, (_, i) => { const t = (i + 1) / 10; return `<line x1="${338 + 268 * t}" y1="872" x2="${338 - flare + (268 + flare * 2) * t}" y2="${hem + 6}" stroke="${shade(c, -.2)}" stroke-width="2.5" opacity=".7"/>`; }).join('');
        if (o.lace) over += Array.from({ length: 13 }, (_, i) => `<circle cx="${338 - flare + 8 + i * ((268 + flare * 2 - 16) / 12)}" cy="${hem + 2 + Math.sin(i / 12 * Math.PI) * 13}" r="8" fill="#fff" stroke="${shade(c, -.1)}" stroke-width="2"/>`).join('');
        if (o.hemLine) over += `<path d="M${338 - flare + 6},${hem - 12} Q472,${hem + 4} ${606 + flare - 6},${hem - 12}" fill="none" stroke="${o.hemLine}" stroke-width="5"/>`;
        over += waist;
        break;
      }
      case 'tutu': {
        over += p.defs + scallop(866, 950, 336, 608, 288, 656, 8, p.fill, tr) + scallop(866, 928, 344, 600, 312, 632, 7, shade(c, .45), tr) + waist;
        if (o.sparkle) over += [[360, 905], [420, 896], [505, 914], [575, 896], [612, 924], [330, 932]].map(q => star5(q[0], q[1], 7, o.sparkle)).join('');
        break;
      }
      case 'shorts': case 'pants': {
        const bot = o.kind === 'pants' ? 1010 : 944;
        fit += p.defs + `<rect x="0" y="864" width="950" height="${bot - 864}" fill="${p.fill}"/>` + `<line x1="472" y1="904" x2="472" y2="${bot}" stroke="${shade(c, -.25)}" stroke-width="4"/>`;
        if (o.kind === 'shorts') fit += `<rect x="0" y="932" width="950" height="12" fill="${tr}"/>`;
        else fit += `<rect x="0" y="948" width="950" height="14" fill="${tr}"/>`;
        over += waist + (o.belt ? `<rect x="458" y="858" width="28" height="19" rx="4" fill="none" stroke="#e9b949" stroke-width="4"/>` : '');
        if (o.bib) front += `<rect x="404" y="800" width="136" height="70" rx="10" fill="${p.fill}" stroke="${tr}" stroke-width="3"/><path d="M418,776 L421,806 M527,776 L524,806" stroke="${tr}" stroke-width="13" stroke-linecap="round"/><circle cx="421" cy="806" r="6" fill="#ffd36e"/><circle cx="524" cy="806" r="6" fill="#ffd36e"/>` + (o.emb ? emblem(o.emb, 472, 836, o.embC || '#fff') : '');
        break;
      }
      case 'bloomer': {
        over += p.defs + `<path d="M336,866 L608,866 Q650,920 610,948 Q540,962 472,944 Q404,962 334,948 Q294,920 336,866Z" fill="${p.fill}" stroke="${tr}" stroke-width="3"/>` + Array.from({ length: 12 }, (_, i) => `<circle cx="${342 + i * 24}" cy="${948 + (i === 5 || i === 6 ? -6 : 0)}" r="8" fill="#fff" stroke="${tr}" stroke-width="2"/>`).join('') + waist;
        break;
      }
    }
    if (o.chain) front += chainLine(350, 884, 594, 884, 26, o.chain);
    if (o.cargo) over += [[372, 896], [548, 896]].map(q => `<rect x="${q[0]}" y="${q[1]}" width="28" height="30" rx="4" fill="${shade(c, -.08)}" stroke="${shade(c, -.28)}" stroke-width="2.5"/><line x1="${q[0]}" y1="${q[1] + 9}" x2="${q[0] + 28}" y2="${q[1] + 9}" stroke="${shade(c, -.28)}" stroke-width="2.5"/>`).join('');
    if (o.rip) over += [[392, 916], [548, 926]].map(q => `<path d="M${q[0]},${q[1]} h26 M${q[0] + 3},${q[1] + 6} h20 M${q[0] + 1},${q[1] + 12} h24" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".9"/>`).join('');
    if (o.slit) over += `<path d="M560,${(o.long ? 960 : 940) - 34} L572,${(o.long ? 960 : 940) + 6} L548,${(o.long ? 960 : 940) + 6} Z" fill="#ffeef3"/>`;
    if (o.tier) over += `<path d="M${338 - 24},904 Q472,918 ${606 + 24},904" fill="none" stroke="${o.tier}" stroke-width="6"/>` + Array.from({ length: 12 }, (_, i) => `<path d="M${318 + i * 26},908 q13,10 26,0" fill="none" stroke="${o.tier}" stroke-width="3"/>`).join('');
    if (o.lace2) front += Array.from({ length: 3 }, (_, i) => `<path d="M462,${880 + i * 14} L482,${892 + i * 14} M482,${880 + i * 14} L462,${892 + i * 14}" stroke="${o.lace2}" stroke-width="3" stroke-linecap="round"/>`).join('');
    if (o.heartBuckle) front += heart(472, 858, 1.05, o.heartBuckle, `stroke="${shade(o.heartBuckle, -.25)}" stroke-width="2"`);
    if (o.emb && !o.bib) over += emblem(o.emb, o.embX || 560, Math.max(o.embY || 922, 918), o.embC || '#fff');
    if (o.bow) front += emblem('bow', 472, 916, o.bow);
    return { fit, over, front };
  }

  const TOP_DEFS = [
    ['t_tee_pink', '草莓短袖·Y2K', { c: '#ffc4d6', neck: 'crew', emb: 'berry', crop: true, necklace: '#e9c45a' }],
    ['t_tee_yellow', '柠檬印花T', { c: '#fff1a8', neck: 'crew', emb: 'lemon', embY: 832, print: 'SOUR', printC: '#e8a400', printS: 22, printY: 878, trim: '#f5d65b' }],
    ['t_tee_mint', '薄荷小熊T', { c: '#c8f0dd', neck: 'crew', emb: 'bear', trim: '#8fd8b5' }],
    ['t_stripe_blue', '法式海魂衫', { c: '#ffffff', c2: '#2f3f7a', pat: 'stripe', neck: 'v', trim: '#2f3f7a', necklace: '#e9c45a' }],
    ['t_stripe_pink', '粉白条纹衫', { c: '#ffffff', c2: '#ffb3cb', pat: 'stripe', neck: 'crew', trim: '#f58fb2', emb: 'heart', embC: '#ff6f9a' }],
    ['t_hood_lav', '香芋字母卫衣', { c: '#d9c8ff', neck: 'hood', print: 'NIE', printC: '#ffffff', printS: 34, printY: 870, rib: 'line' }],
    ['t_hood_grey', '街头拉链卫衣', { c: '#bdb8c9', neck: 'hood', zip: '#3a3a3a', emb: 'cat', embX: 530, embY: 846, embC: '#3a3a3a', rib: 'line' }],
    ['t_hood_peach', '蜜桃卫衣', { c: '#ffd2c2', neck: 'hood', emb: 'peach', rib: 'line' }],
    ['t_knit_cream', '奶油麻花毛衣', { c: '#fff1d6', neck: 'turtle', cable: true, rib: 'line', trim: '#f1d9a8' }],
    ['t_knit_red', '圣诞红毛衣', { c: '#e94a5c', c2: '#ffffff', pat: 'knit', neck: 'turtle', rib: 'line', trim: '#c7354a', emb: 'star', embC: '#fff6c2' }],
    ['t_knit_mint', '学院菱格背心', { c: '#bdeedb', c2: '#7cc9a8', pat: 'argyle', neck: 'v', rib: 'line', trim: '#3d6b5a' }],
    ['t_cardi_pink', '樱花开衫', { c: '#ffb8cf', neck: 'v', open: true, inner: '#fff', rib: 'line', trim: '#f58fb2' }],
    ['t_cardi_blue', '韩系雾蓝开衫', { c: '#bcd3ff', neck: 'v', open: true, inner: '#fff8e6', rib: 'line', trim: '#8fadea', buttons: '#ffffff', necklace: '#ffffff' }],
    ['t_cardi_yellow', '小鸡开衫', { c: '#ffe27a', neck: 'v', open: true, inner: '#fff', rib: 'line', trim: '#f2c33f' }],
    ['t_blouse_white', '娃娃领衬衫', { c: '#ffffff', neck: 'collar', collarC: '#ffffff', buttons: '#ffb3cb', tie: '#ff8fb3', trim: '#f1e4ea' }],
    ['t_blouse_dot', '波点衬衫', { c: '#fff4f8', c2: '#ffb3cb', pat: 'dot', neck: 'collar', buttons: '#ff8fb3', trim: '#f7c6d8' }],
    ['t_blouse_gingham', '格纹娃娃衫', { c: '#ffffff', c2: '#ffa3bf', pat: 'gingham', neck: 'collar', tie: '#ff6f9a', trim: '#f58fb2' }],
    ['t_blouse_blue', '天空格衬衫', { c: '#ffffff', c2: '#9cc3ff', pat: 'gingham', neck: 'collar', collarC: '#ffffff', buttons: '#7aa5ee', trim: '#9cc3ff' }],
    ['t_sailor', '水手上衣', { c: '#fbfcff', neck: 'sailor', tie: '#ff4f6d', trim: '#3b4a8c' }],
    ['t_sailor_pink', '粉色水手衫', { c: '#fff6fa', neck: 'sailor', collarC: '#ff9ec4', tie: '#ffffff', trim: '#ff9ec4' }],
    ['t_frill_white', '荷叶边衬衫', { c: '#ffffff', neck: 'frill', trim: '#f1e4ea', emb: 'bow', embC: '#ffb3cb', embY: 820 }],
    ['t_frill_lav', '紫藤一字肩', { c: '#e6dcff', neck: 'none', offsh: '#ffffff', trim: '#c7b5f2', rib: false }],
    ['t_crop_heart', 'Y2K辣妹露脐衫', { c: '#ff8fb3', c2: '#ffd6e6', pat: 'heart', neck: 'crew', crop: true, necklace: '#c0c4d6', print: 'BABY', printS: 22, printY: 846 }],
    ['t_crop_star', '亮片星星背心', { c: '#8fa8ef', c2: '#e2e6ff', pat: 'sequin', neck: 'crew', crop: true, emb: 'star', embC: '#fff6c2' }],
    ['t_cami_berry', '草莓吊带', { c: '#fff4f8', pat: 'berry', strap: true, trim: '#ff8fb3' }],
    ['t_cami_cherry', '法式樱桃吊带', { c: '#fffaf0', c2: '#ff4f6d', pat: 'cherry', strap: true, trim: '#ff6f86' }],
    ['t_flower', '小雏菊上衣', { c: '#fff9d6', c2: '#ffffff', pat: 'flower', neck: 'collar', collarC: '#fff', trim: '#f2dc85' }],
    ['t_cloud', '云朵上衣', { c: '#d5ecff', c2: '#ffffff', pat: 'cloud', neck: 'crew', trim: '#a9d4fa' }],
    ['t_plaid', '复古格纹西装', { c: '#e8c99a', c2: '#8a5f3e', pat: 'plaid', neck: 'none', lapel: true, inner: '#fff', btn2: '#5a3b2e', trim: '#8a5f3e' }],
    ['t_blazer_black', '甜酷黑西装', { c: '#2e2a33', neck: 'none', lapel: true, inner: '#ffd6e6', btn2: '#e9c45a', trim: '#1e1b22', necklace: '#e9c45a' }],
    ['t_blazer_cream', '法式奶油西装', { c: '#f5ead7', neck: 'none', lapel: true, inner: '#2e2a33', btn2: '#c9a86a', trim: '#d9c5a4' }],
    ['t_tweed', '小香风外套', { c: '#ffe0ea', c2: '#ff9ec4', pat: 'tweed', neck: 'crew', trim: '#2e2a33', buttons: '#e9c45a', rib: false }],
    ['t_leopard', '豹纹辣妹上衣', { c: '#f2c58a', c2: '#5a3b2e', pat: 'leopard', neck: 'v', crop: true, trim: '#5a3b2e', necklace: '#e9c45a' }],
    ['t_corset_black', '黑色绑带上衣', { c: '#2e2a33', neck: 'none', strap: false, corset: '#ff8fb3', trim: '#1e1b22', offsh: '#2e2a33', rib: false }],
    ['t_corset_pink', '粉色束腰衫', { c: '#ffd6e6', neck: 'frill', corset: '#ff6f9a', trim: '#ff9ec4' }],
    ['t_puffer_pink', '面包羽绒服', { c: '#ffc4d8', neck: 'turtle', quilt: true, zip: '#ffffff', trim: '#f58fb2' }],
    ['t_puffer_black', '酷黑羽绒服', { c: '#3a3640', neck: 'turtle', quilt: true, zip: '#e9c45a', trim: '#26232b' }],
    ['t_leather', '机车皮衣', { c: '#2e2a33', neck: 'none', lapel: true, inner: '#ffffff', zip: '#c0c4d6', trim: '#1e1b22', print: '', belt2: '#1e1b22' }],
    ['t_denim_jacket', '牛仔夹克', { c: '#86ade6', pat: 'denim', neck: 'none', lapel: true, inner: '#ffffff', btn2: '#e9c45a', trim: '#5c86c4' }],
    ['t_varsity', '棒球夹克', { c: '#e94a5c', neck: 'crew', zip: '#ffffff', print: 'N', printS: 44, printY: 864, trim: '#ffffff', rib: 'line' }],
    ['t_hounds', '千鸟格毛衣', { c: '#ffffff', c2: '#2e2a33', pat: 'hounds', neck: 'turtle', trim: '#2e2a33', rib: 'line' }],
    ['t_checker', '棋盘格针织', { c: '#fff1d6', c2: '#ffb3cb', pat: 'checker', neck: 'v', trim: '#f58fb2', rib: 'line', crop: true }],
    ['t_offsh_white', '法式一字肩', { c: '#ffffff', neck: 'none', offsh: '#ffffff', trim: '#f1e4ea', rib: false, necklace: '#e9c45a' }],
    ['t_babytee_black', '黑粉辣妹T', { c: '#2e2a33', neck: 'crew', crop: true, trim: '#ff8fb3', print: 'SPICY', printC: '#ff8fb3', printS: 24, printY: 842 }],
    ['t_cardi_heart', '爱心扣开衫', { c: '#fff1d6', neck: 'v', open: true, inner: '#ffb3cb', rib: 'line', trim: '#e6cfa3', emb: 'heart', embX: 530, embY: 846, embC: '#ff6f9a' }],
    ['t_sporty', '运动拉链衫', { c: '#ffffff', c2: '#3a3a3a', pat: 'vstripe', neck: 'turtle', zip: '#3a3a3a', trim: '#3a3a3a', crop: true }],
    ['t_sequin_silver', '银色亮片吊带', { c: '#c9cfe0', c2: '#ffffff', pat: 'sequin', strap: true, trim: '#9aa3bd' }],
    ['t_vest_bunny', '兔兔马甲', { c: '#ffffff', neck: 'collar', collarC: '#ffffff', emb: 'bunny', embC: '#ff9ec4', trim: '#ffc4d8', rib: 'line' }]
  ];
  const BOTTOM_DEFS = [
    ['b_skirt_pink', '韩系蛋糕裙', { kind: 'skirt', c: '#ffb3cb', lace: true, tier: '#ffffff' }],
    ['b_skirt_dot', '波点小短裙', { kind: 'skirt', c: '#ff8fb3', c2: '#ffffff', pat: 'dot', lace: true }],
    ['b_skirt_berry', '草莓半身裙', { kind: 'skirt', c: '#fff4f8', pat: 'berry', trim: '#ff8fb3', lace: true }],
    ['b_skirt_cherry', '樱桃半身裙', { kind: 'skirt', c: '#fffaf0', c2: '#ff4f6d', pat: 'cherry', trim: '#ff6f86', lace: true }],
    ['b_skirt_flower', '法式碎花开衩裙', { kind: 'skirt', c: '#d5f2ff', c2: '#ffffff', pat: 'flower', trim: '#9fd2f0', long: true, slit: true }],
    ['b_skirt_gingham', '格纹野餐裙', { kind: 'skirt', c: '#ffffff', c2: '#ff9ec4', pat: 'gingham', trim: '#f58fb2', long: true, bow: '#ff6f9a' }],
    ['b_skirt_denim', '牛仔链条短裙', { kind: 'skirt', c: '#7fa8e0', pat: 'denim', trim: '#5c86c4', hemLine: '#ffd36e', chain: '#e9c45a' }],
    ['b_skirt_lemon', '柠檬黄短裙', { kind: 'skirt', c: '#ffe27a', trim: '#f2c33f', emb: 'lemon' }],
    ['b_pleat_navy', '学院百褶裙', { kind: 'pleat', c: '#3b4a8c', trim: '#2c386f', heartBuckle: '#e9c45a' }],
    ['b_pleat_plaid', '格子百褶裙', { kind: 'pleat', c: '#e9a0a8', c2: '#9c3d4f', pat: 'plaid', trim: '#9c3d4f' }],
    ['b_pleat_lav', '香芋百褶裙', { kind: 'pleat', c: '#cdb8ff', trim: '#a68ae6' }],
    ['b_pleat_mint', '薄荷百褶裙', { kind: 'pleat', c: '#a8e6cf', trim: '#7cc9a8' }],
    ['b_pleat_brown', '复古焦糖格裙', { kind: 'pleat', c: '#c99b76', c2: '#8a5f3e', pat: 'plaid', trim: '#5a3b2e', chain: '#e9c45a' }],
    ['b_tutu_pink', '芭蕾纱裙', { kind: 'tutu', c: '#ffc4d8', sparkle: '#fff6c2' }],
    ['b_tutu_lav', '星空纱裙', { kind: 'tutu', c: '#c6b3ff', sparkle: '#ffd36e' }],
    ['b_tutu_mint', '人鱼纱裙', { kind: 'tutu', c: '#b5ecdf', sparkle: '#ffffff' }],
    ['b_tutu_yellow', '蛋黄纱裙', { kind: 'tutu', c: '#ffe8a3', sparkle: '#ff9ec4' }],
    ['b_shorts_denim', '破洞牛仔短裤', { kind: 'shorts', c: '#86ade6', pat: 'denim', trim: '#5c86c4', belt: true, rip: true }],
    ['b_shorts_pink', '草莓短裤', { kind: 'shorts', c: '#ffb3cb', trim: '#f58fb2', emb: 'berry', embX: 560, embY: 900 }],
    ['b_shorts_stripe', '条纹短裤', { kind: 'shorts', c: '#ffffff', c2: '#8fb4ef', pat: 'vstripe', trim: '#6e94d8' }],
    ['b_shorts_khaki', '卡其工装短裤', { kind: 'shorts', c: '#e2c497', trim: '#c4a170', belt: true, cargo: true, chain: '#c0c4d6' }],
    ['b_pants_denim', '破洞阔腿牛仔', { kind: 'pants', c: '#7fa8e0', pat: 'denim', trim: '#5c86c4', belt: true, rip: true }],
    ['b_pants_pink', '粉粉睡裤', { kind: 'pants', c: '#ffd6e6', c2: '#ffffff', pat: 'heart', trim: '#ff9ec4' }],
    ['b_pants_cloud', '云朵睡裤', { kind: 'pants', c: '#d5ecff', c2: '#ffffff', pat: 'cloud', trim: '#a9d4fa' }],
    ['b_pants_plaid', '格纹长裤', { kind: 'pants', c: '#f7d9a8', c2: '#c98a4b', pat: 'plaid', trim: '#c98a4b' }],
    ['b_overall_denim', '背带短裤', { kind: 'shorts', c: '#86ade6', trim: '#5c86c4', bib: true, emb: 'heart', embC: '#ff8fb3' }],
    ['b_overall_pink', '粉色背带裤', { kind: 'pants', c: '#ffb3cb', trim: '#f58fb2', bib: true, emb: 'bunny', embC: '#ff8fb3' }],
    ['b_overall_yellow', '小鸭背带裤', { kind: 'shorts', c: '#ffe27a', trim: '#f2c33f', bib: true, emb: 'star', embC: '#ffffff' }],
    ['b_mini_black', '甜酷黑皮裙', { kind: 'skirt', c: '#2e2a33', trim: '#1e1b22', chain: '#c0c4d6', heartBuckle: '#ff8fb3' }],
    ['b_mini_leopard', '豹纹迷你裙', { kind: 'skirt', c: '#f2c58a', c2: '#5a3b2e', pat: 'leopard', trim: '#5a3b2e', chain: '#e9c45a' }],
    ['b_tweed_skirt', '小香风短裙', { kind: 'skirt', c: '#ffe0ea', c2: '#ff9ec4', pat: 'tweed', trim: '#2e2a33', hemLine: '#2e2a33' }],
    ['b_hounds_skirt', '千鸟格短裙', { kind: 'pleat', c: '#ffffff', c2: '#2e2a33', pat: 'hounds', trim: '#2e2a33', heartBuckle: '#e9c45a' }],
    ['b_checker_skirt', '棋盘格短裙', { kind: 'skirt', c: '#ffffff', c2: '#2e2a33', pat: 'checker', trim: '#2e2a33', chain: '#c0c4d6' }],
    ['b_satin_long', '法式缎面长裙', { kind: 'skirt', c: '#f5ead7', trim: '#d9c5a4', long: true, slit: true }],
    ['b_lace_up', '绑带短裙', { kind: 'skirt', c: '#ff8fb3', trim: '#e0567f', lace2: '#ffffff', tier: '#ffd6e6' }],
    ['b_cargo_black', '街头工装裤', { kind: 'pants', c: '#3a3640', trim: '#26232b', cargo: true, chain: '#c0c4d6', belt: true }],
    ['b_cargo_khaki', '卡其工装裤', { kind: 'pants', c: '#d9c19a', trim: '#b39b74', cargo: true, belt: true }],
    ['b_sweat_grey', '运动卫裤', { kind: 'pants', c: '#cfcbd8', trim: '#a9a4b8', print: '' }],
    ['b_leather_shorts', '皮质短裤', { kind: 'shorts', c: '#2e2a33', trim: '#1e1b22', chain: '#e9c45a', belt: true }],
    ['b_sequin_skirt', '亮片派对裙', { kind: 'skirt', c: '#c9cfe0', c2: '#ffffff', pat: 'sequin', trim: '#9aa3bd' }],
    ['b_tutu_black', '暗黑纱裙', { kind: 'tutu', c: '#3a3640', trim: '#1e1b22', sparkle: '#ff8fb3' }],
    ['b_argyle_skirt', '菱格学院裙', { kind: 'pleat', c: '#bdeedb', c2: '#7cc9a8', pat: 'argyle', trim: '#3d6b5a' }],
    ['b_bloomer_white', '蕾丝南瓜裤', { kind: 'bloomer', c: '#ffffff', trim: '#f1d3df' }],
    ['b_bloomer_pink', '粉嫩南瓜裤', { kind: 'bloomer', c: '#ffd6e6', c2: '#ffffff', pat: 'dot', trim: '#ff9ec4', bow: '#ff8fb3' }]
  ];
  /* 30 套新套装：上衣 + 下装 组合成一体的造型 */
  const SET_DEFS = [
    ['s_lolita', '甜心洛丽塔', { c: '#ffd6e6', neck: 'frill', tie: '#ff6f9a', trim: '#ff9ec4' }, { kind: 'tutu', c: '#ffb3cb', sparkle: '#ffffff' }],
    ['s_maid', '咖啡女仆装', { c: '#3d3446', neck: 'collar', collarC: '#ffffff', tie: '#ff6f86', trim: '#2a2333' }, { kind: 'skirt', c: '#3d3446', trim: '#2a2333', lace: true, emb: 'heart', embX: 472, embY: 900, embC: '#ffffff' }],
    ['s_cheer', '元气啦啦队', { c: '#ffffff', neck: 'v', trim: '#ff6f86', emb: 'star', embC: '#ff6f86' }, { kind: 'pleat', c: '#ff6f86', trim: '#d93855' }],
    ['s_ballet', '小天鹅芭蕾', { c: '#fff0f5', strap: true, trim: '#ffc4d8' }, { kind: 'tutu', c: '#fff0f5', trim: '#ffc4d8', sparkle: '#ffd36e' }],
    ['s_picnic', '野餐格子裙', { c: '#ffffff', c2: '#ff9ec4', pat: 'gingham', neck: 'collar', trim: '#f58fb2' }, { kind: 'skirt', c: '#ffffff', c2: '#ff9ec4', pat: 'gingham', trim: '#f58fb2', long: true, lace: true }],
    ['s_school_jk', '日系JK制服', { c: '#ffffff', neck: 'sailor', tie: '#ff4f6d', trim: '#3b4a8c' }, { kind: 'pleat', c: '#3b4a8c', trim: '#2c386f' }],
    ['s_school_plaid', '英伦学院风', { c: '#ffffff', neck: 'collar', tie: '#9c3d4f', trim: '#e3d6dc', buttons: '#9c3d4f' }, { kind: 'pleat', c: '#e9a0a8', c2: '#9c3d4f', pat: 'plaid', trim: '#9c3d4f' }],
    ['s_peach', '水蜜桃连衣裙', { c: '#ffd2c2', neck: 'collar', collarC: '#ffffff', emb: 'peach', trim: '#f5ab95' }, { kind: 'skirt', c: '#ffd2c2', trim: '#f5ab95', lace: true }],
    ['s_blueberry', '蓝莓连衣裙', { c: '#b9c6ff', c2: '#7f8fe6', pat: 'dot', neck: 'frill', trim: '#7f8fe6' }, { kind: 'skirt', c: '#b9c6ff', c2: '#7f8fe6', pat: 'dot', trim: '#7f8fe6', lace: true }],
    ['s_lemonade', '柠檬汽水裙', { c: '#e5fff3', neck: 'collar', emb: 'lemon', trim: '#9fe3c4' }, { kind: 'skirt', c: '#fff7c2', c2: '#ffe14d', pat: 'stripe', trim: '#f2c33f', long: true }],
    ['s_icecream', '冰淇淋甜筒裙', { c: '#fff2f6', neck: 'frill', emb: 'icecream', trim: '#ffb3cb' }, { kind: 'tutu', c: '#ffd6e6', sparkle: '#9ee6d0' }],
    ['s_milk', '奶牛连体衣', { c: '#ffffff', c2: '#3a3a3a', pat: 'dot', neck: 'crew', trim: '#ffb3cb', emb: 'heart', embC: '#ff8fb3' }, { kind: 'pants', c: '#ffffff', c2: '#3a3a3a', pat: 'dot', trim: '#ffb3cb' }],
    ['s_panda', '熊猫连体衣', { c: '#ffffff', neck: 'hood', trim: '#3a3a3a', emb: 'paw', embC: '#3a3a3a' }, { kind: 'pants', c: '#3a3a3a', trim: '#222222' }],
    ['s_frog', '小青蛙连体衣', { c: '#a6e3a1', neck: 'hood', trim: '#7cc690', emb: 'clover', embC: '#ffffff' }, { kind: 'pants', c: '#a6e3a1', trim: '#7cc690' }],
    ['s_chick', '小黄鸡连体衣', { c: '#ffe27a', neck: 'hood', trim: '#f2c33f', emb: 'heart', embC: '#ff9a3c' }, { kind: 'pants', c: '#ffe27a', trim: '#ff9a3c' }],
    ['s_pig', '粉红小猪装', { c: '#ffc4d0', neck: 'hood', trim: '#f59bb0', emb: 'paw', embC: '#f59bb0' }, { kind: 'pants', c: '#ffc4d0', trim: '#f59bb0' }],
    ['s_fox', '小狐狸连体衣', { c: '#ffb070', neck: 'hood', trim: '#ffffff', emb: 'paw', embC: '#ffffff' }, { kind: 'pants', c: '#ffb070', trim: '#e88b45' }],
    ['s_sheep', '小绵羊睡衣', { c: '#fffaf0', c2: '#f1e6d2', pat: 'cloud', neck: 'hood', trim: '#e8dcc4', emb: 'moon' }, { kind: 'pants', c: '#fffaf0', c2: '#f1e6d2', pat: 'cloud', trim: '#e8dcc4' }],
    ['s_bunny_pj', '胡萝卜兔睡衣', { c: '#fff4e8', c2: '#ffd2a8', pat: 'dot', neck: 'collar', buttons: '#ff9a3c', trim: '#ffbf8a', emb: 'carrot', embX: 548, embY: 840 }, { kind: 'pants', c: '#fff4e8', c2: '#ffd2a8', pat: 'dot', trim: '#ffbf8a' }],
    ['s_star_pj', '星星月亮睡衣', { c: '#c9c4ff', c2: '#fff6c2', pat: 'star', neck: 'collar', collarC: '#fff', buttons: '#ffd36e', trim: '#a69ff0' }, { kind: 'pants', c: '#c9c4ff', c2: '#fff6c2', pat: 'star', trim: '#a69ff0' }],
    ['s_denim_set', '牛仔背带套装', { c: '#fff4f8', c2: '#ffb3cb', pat: 'stripe', neck: 'crew', trim: '#ff9ec4' }, { kind: 'pants', c: '#7fa8e0', trim: '#5c86c4', bib: true, emb: 'heart', embC: '#ff8fb3' }],
    ['s_overall_skirt', '小熊背带裙', { c: '#ffffff', neck: 'collar', trim: '#f1e4ea' }, { kind: 'shorts', c: '#c99b76', trim: '#a87a58', bib: true, emb: 'bear' }],
    ['s_snow', '雪人冬装', { c: '#ffffff', neck: 'turtle', trim: '#ff6f86', buttons: '#3a3a3a', rib: 'line' }, { kind: 'pants', c: '#ff8fa3', trim: '#ff6f86' }],
    ['s_pumpkin', '南瓜万圣装', { c: '#ff9a3c', c2: '#ffb870', pat: 'vstripe', neck: 'crew', trim: '#5b3f7a', emb: 'star', embC: '#5b3f7a' }, { kind: 'bloomer', c: '#5b3f7a', trim: '#3f2a58' }],
    ['s_reindeer', '小麋鹿圣诞装', { c: '#b98763', neck: 'turtle', trim: '#e94a5c', emb: 'star', embC: '#ffd36e' }, { kind: 'tutu', c: '#e94a5c', trim: '#c7354a', sparkle: '#ffffff' }],
    ['s_newyear', '新年红袄', { c: '#e94a5c', c2: '#ffd36e', pat: 'flower', neck: 'collar', collarC: '#ffd36e', buttons: '#ffd36e', trim: '#ffd36e' }, { kind: 'pants', c: '#e94a5c', trim: '#ffd36e' }],
    ['s_mermaid', '小美人鱼', { c: '#b5ecdf', strap: true, trim: '#7cd3c0', emb: 'star', embC: '#fff' }, { kind: 'skirt', c: '#8fd8e6', c2: '#b5ecdf', pat: 'stripe', trim: '#5ab8cc', long: true, lace: true }],
    ['s_fairy', '花仙子裙', { c: '#e8ffd9', c2: '#ffffff', pat: 'flower', neck: 'frill', trim: '#a6e3a1' }, { kind: 'tutu', c: '#d6f5c4', trim: '#a6e3a1', sparkle: '#ff9ec4' }],
    ['s_baker', '小小烘焙师', { c: '#ffffff', neck: 'collar', buttons: '#ffb3cb', trim: '#f1e4ea', emb: 'icecream', embX: 548, embY: 842 }, { kind: 'skirt', c: '#ffe8f0', c2: '#ffb3cb', pat: 'gingham', trim: '#ff9ec4', lace: true }],
    ['s_sweetcool', '韩系甜酷套装', { c: '#2e2a33', neck: 'none', lapel: true, inner: '#ffd6e6', btn2: '#e9c45a', trim: '#1e1b22' }, { kind: 'pleat', c: '#ffb3cb', c2: '#2e2a33', pat: 'plaid', trim: '#2e2a33', chain: '#c0c4d6' }],
    ['s_y2k', 'Y2K千禧辣妹', { c: '#ff8fb3', neck: 'crew', crop: true, print: 'Y2K', printS: 26, printY: 846, necklace: '#c0c4d6' }, { kind: 'skirt', c: '#86ade6', pat: 'denim', trim: '#5c86c4', chain: '#c0c4d6', heartBuckle: '#ff8fb3' }],
    ['s_french', '法式小香风', { c: '#f5ead7', c2: '#2e2a33', pat: 'tweed', neck: 'crew', buttons: '#e9c45a', trim: '#2e2a33', rib: false }, { kind: 'skirt', c: '#f5ead7', c2: '#2e2a33', pat: 'tweed', trim: '#2e2a33', hemLine: '#2e2a33' }],
    ['s_street', '街头潮酷', { c: '#bdb8c9', neck: 'hood', print: 'NIE', printC: '#2e2a33', printS: 34, printY: 870, trim: '#3a3640', rib: 'line' }, { kind: 'pants', c: '#3a3640', trim: '#26232b', cargo: true, chain: '#c0c4d6' }],
    ['s_leopard', '豹纹摩登', { c: '#2e2a33', neck: 'none', offsh: '#2e2a33', trim: '#1e1b22', rib: false, necklace: '#e9c45a' }, { kind: 'skirt', c: '#f2c58a', c2: '#5a3b2e', pat: 'leopard', trim: '#5a3b2e' }],
    ['s_party', '亮片派对', { c: '#c9cfe0', c2: '#ffffff', pat: 'sequin', strap: true, trim: '#9aa3bd' }, { kind: 'tutu', c: '#c9cfe0', trim: '#9aa3bd', sparkle: '#ffffff' }],
    ['s_dark', '暗黑哥特', { c: '#2e2a33', neck: 'frill', corset: '#c7354a', trim: '#1e1b22' }, { kind: 'tutu', c: '#3a3640', trim: '#1e1b22', sparkle: '#c7354a' }],
    ['s_biker', '机车甜心', { c: '#2e2a33', neck: 'none', lapel: true, inner: '#ffb3cb', zip: '#c0c4d6', trim: '#1e1b22' }, { kind: 'shorts', c: '#86ade6', pat: 'denim', trim: '#5c86c4', rip: true, belt: true }],
    ['s_cute_bow', '蝴蝶结泡泡裙', { c: '#ffd6e6', c2: '#ffffff', pat: 'heart', neck: 'frill', tie: '#ff6f9a', trim: '#ff9ec4' }, { kind: 'tutu', c: '#ffc4d8', sparkle: '#ffffff', bow: '#ff6f9a' }],
    ['s_cute_pudding', '布丁小狗装', { c: '#fff1c2', neck: 'collar', collarC: '#ffffff', emb: 'paw', embC: '#c99b76', trim: '#e6c47a' }, { kind: 'bloomer', c: '#c99b76', trim: '#8a5f3e' }],
    ['s_cute_strawbear', '草莓熊熊裙', { c: '#ffb3cb', neck: 'hood', emb: 'bear', trim: '#ff8fb3', rib: 'line' }, { kind: 'skirt', c: '#fff4f8', pat: 'berry', trim: '#ff8fb3', lace: true }],
    ['s_cute_cream', '奶油兔兔裙', { c: '#fffaf0', neck: 'collar', collarC: '#ffe0ea', emb: 'bunny', embC: '#ffb3cb', trim: '#f1e2c8' }, { kind: 'skirt', c: '#fffaf0', c2: '#ffe0ea', pat: 'dot', trim: '#ffb3cb', lace: true, bow: '#ffb3cb' }],
    ['s_cute_cloud', '软糯云朵裙', { c: '#d5ecff', c2: '#ffffff', pat: 'cloud', neck: 'frill', trim: '#a9d4fa' }, { kind: 'tutu', c: '#e6f4ff', trim: '#a9d4fa', sparkle: '#ffe58a' }],
    ['s_cute_candy', '糖果条纹裙', { c: '#ffffff', c2: '#ffb3cb', pat: 'vstripe', neck: 'collar', tie: '#7fd0ff', trim: '#ff9ec4' }, { kind: 'skirt', c: '#ffffff', c2: '#bfe6ff', pat: 'stripe', trim: '#7fd0ff', lace: true, tier: '#ffb3cb' }],
    ['s_cute_kitten', '粉猫咪睡衣', { c: '#ffe0ea', c2: '#ffffff', pat: 'dot', neck: 'hood', emb: 'cat', embC: '#ff9ec4', trim: '#ffb3cb' }, { kind: 'pants', c: '#ffe0ea', c2: '#ffffff', pat: 'heart', trim: '#ffb3cb' }],
    ['s_cute_cherrybaby', '樱桃宝宝裙', { c: '#fffaf0', neck: 'collar', collarC: '#ffffff', emb: 'cherry', trim: '#ff6f86', buttons: '#ff4f6d' }, { kind: 'bloomer', c: '#ffd6e0', c2: '#ff4f6d', pat: 'cherry', trim: '#ff6f86', bow: '#ff4f6d' }],
    ['s_sport', '运动小甜心', { c: '#ffffff', c2: '#ff9ec4', pat: 'vstripe', neck: 'v', trim: '#ff6f9a', emb: 'heart', embC: '#ff6f9a' }, { kind: 'shorts', c: '#ff8fb3', trim: '#ffffff' }]
  ];
  const TOPS = [{ id: 'none', name: '不穿上衣', fit: '', over: '' }].concat(TOP_DEFS.map(d => Object.assign({ id: d[0], name: d[1] }, makeTop(Object.assign({ key: d[0] }, d[2])))));
  const BOTTOMS = [{ id: 'none', name: '不穿下装', fit: '', over: '', front: '' }].concat(BOTTOM_DEFS.map(d => Object.assign({ id: d[0], name: d[1] }, makeBottom(Object.assign({ key: d[0] }, d[2])))));
  SET_DEFS.forEach(d => {
    const b = makeBottom(Object.assign({ key: d[0] + 'b' }, d[3])), t = makeTop(Object.assign({ key: d[0] + 't' }, d[2]));
    OUTFITS.push({ id: d[0], name: d[1], fit: b.fit + t.fit, over: b.over + t.over + b.front });
  });


  /* 经典款升级：保留可爱，加时髦小配饰 */
  const pearl = (y = 784, sag = 30, col = '#ffffff') => Array.from({ length: 15 }, (_, i) => { const u = i / 14, x = 398 + 148 * u, yy = y + Math.sin(u * Math.PI) * sag; return `<circle cx="${x.toFixed(1)}" cy="${yy.toFixed(1)}" r="5.2" fill="${col}" stroke="#e6d8e0" stroke-width="1.4"/><circle cx="${(x - 1.6).toFixed(1)}" cy="${(yy - 1.6).toFixed(1)}" r="1.5" fill="#fff"/>`; }).join('');
  const choker = (col = '#2e2a33', pend = '#ff8fb3') => `<path d="M368,776 Q472,800 576,776" fill="none" stroke="${col}" stroke-width="9" stroke-linecap="round"/>` + heart(472, 790, .85, pend, `stroke="${shade(pend, -.25)}" stroke-width="2"`);
  const UPGRADES = {
    hoodie: ['字母爱心卫衣', chainLine(404, 782, 540, 782, 30, '#c0c4d6')],
    overall: ['草莓背带裙', pearl()],
    sailor: ['日系水手服', choker('#3b4a8c', '#ffd36e')],
    princess: ['公主泡泡裙', pearl(782, 26, '#fff6fb')],
    bear: ['小熊毛绒外套', choker('#c7354a', '#ffd36e')],
    kimono: ['樱花和风裙', ''],
    xmas: ['圣诞丝绒裙', pearl()],
    duck: ['小鸭甜酷开衫', chainLine(404, 782, 540, 782, 30, '#e9c45a')],
    denim: ['牛仔背带·链条款', chainLine(350, 884, 594, 884, 24, '#c0c4d6')],
    knit: ['奶油针织·珍珠款', pearl()],
    magic: ['魔法少女裙', choker('#ff6f9a', '#fff6c2')],
    bunnysuit: ['兔兔连体衣', choker('#ffb3cb', '#ffffff')],
    kitty: ['猫咪卫衣·甜酷款', choker('#2e2a33', '#ff8fb3')],
    cake: ['蛋糕小洋装', pearl()],
    pajama: ['云朵睡衣', ''],
    dino: ['小恐龙连体衣', ''],
    bee: ['小蜜蜂背心', choker('#5b4636', '#ffd84d')],
    melon: ['西瓜夏日裙', pearl()],
    cherry: ['樱桃法式裙', chainLine(404, 782, 540, 782, 30, '#e9c45a')]
  };
  OUTFITS.forEach(o => { const u = UPGRADES[o.id]; if (u) { o.name = u[0]; if (u[1]) o.over = (o.over || '') + u[1]; } });
  const HEADWEAR = [
    { id: 'none', name: '不戴头饰' },
    { id: 'bow', name: '大蝴蝶结', layer: 'front' },
    { id: 'crown', name: '小皇冠', layer: 'front' },
    { id: 'cat', name: '猫猫耳', layer: 'back' },
    { id: 'bunny', name: '兔兔耳', layer: 'back' },
    { id: 'flower', name: '花环', layer: 'front' },
    { id: 'beret', name: '贝雷帽', layer: 'front' },
    { id: 'santa', name: '圣诞帽', layer: 'front' },
    { id: 'bearEar', name: '小熊耳', layer: 'back' },
    { id: 'devil', name: '小恶魔角', layer: 'front' },
    { id: 'halo', name: '天使光环', layer: 'front' },
    { id: 'witch', name: '魔女帽', layer: 'front' },
    { id: 'phones', name: '猫耳耳机', layer: 'front' },
    { id: 'maid', name: '蕾丝发带', layer: 'front' }
  ];
  function headSVG(id, color) {
    const hw = HEADWEAR.find(h => h.id === id);
    if (hw && hw.svg) return hw.svg();
    switch (id) {
      case 'bow': return `<g transform="translate(705,118) rotate(22) scale(1.25)">
          <path d="M0,0 C-40,-62 -112,-44 -98,10 C-88,52 -30,32 0,0Z" fill="#ff7eaa" stroke="#e25d8f" stroke-width="3"/>
          <path d="M0,0 C40,-62 112,-44 98,10 C88,52 30,32 0,0Z" fill="#ff7eaa" stroke="#e25d8f" stroke-width="3"/>
          <path d="M-62,-22 C-50,-36 -28,-22 -22,-10" fill="none" stroke="#ffc1d7" stroke-width="7" stroke-linecap="round"/>
          <path d="M62,-22 C50,-36 28,-22 22,-10" fill="none" stroke="#ffc1d7" stroke-width="7" stroke-linecap="round"/>
          <path d="M-8,8 L-34,70 L-18,62 L-8,76 Z M8,8 L34,70 L18,62 L8,76 Z" fill="#ff7eaa" stroke="#e25d8f" stroke-width="3" stroke-linejoin="round"/>
          <ellipse cx="0" cy="2" rx="17" ry="20" fill="#ff93b9" stroke="#e25d8f" stroke-width="3"/></g>`;
      case 'crown': return `<defs><linearGradient id="ID_c" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff0a8"/><stop offset="1" stop-color="#ffc54d"/></linearGradient></defs>
        <g transform="translate(478,30) rotate(-6)">
          <path d="M-105,48 L-110,-18 L-58,18 L0,-48 L58,18 L110,-18 L105,48 Q0,62 -105,48Z" fill="url(#ID_c)" stroke="#e0a03a" stroke-width="4" stroke-linejoin="round"/>
          <circle cx="-110" cy="-22" r="9" fill="#fff" stroke="#e0a03a" stroke-width="3"/><circle cx="0" cy="-52" r="10" fill="#fff" stroke="#e0a03a" stroke-width="3"/><circle cx="110" cy="-22" r="9" fill="#fff" stroke="#e0a03a" stroke-width="3"/>
          ${heart(0, 14, 1.4, '#ff6f9a')}<circle cx="-62" cy="34" r="8" fill="#7fc8ff"/><circle cx="62" cy="34" r="8" fill="#b28bff"/></g>`;
      case 'cat': {
        const ear = `<path d="M92,196 L112,8 L258,112 Z" fill="${color}" stroke="rgba(0,0,0,.15)" stroke-width="3" stroke-linejoin="round"/><path d="M128,166 L136,58 L216,118 Z" fill="#ffb3cb"/>`;
        return ear + `<g transform="translate(942,0) scale(-1,1)">${ear}</g>`;
      }
      case 'bunny': {
        const ear = `<g transform="rotate(-12 370 40)"><ellipse cx="370" cy="0" rx="44" ry="104" fill="#fff" stroke="#f2c6d6" stroke-width="4"/><ellipse cx="370" cy="10" rx="21" ry="76" fill="#ffc4d8"/></g>`;
        return ear + `<g transform="translate(942,0) scale(-1,1)">${ear}</g>`;
      }
      case 'flower': {
        let s = '';
        const xs = [120, 200, 285, 375, 471, 567, 657, 742, 822];
        xs.forEach((x, i) => {
          const y = domeY(x) + 18;
          if (i < xs.length - 1) { const mx = (x + xs[i + 1]) / 2; s += `<ellipse cx="${mx}" cy="${domeY(mx) + 18}" rx="20" ry="9" fill="#7fd49a" transform="rotate(${(mx - 471) / 8} ${mx} ${domeY(mx) + 18})"/>`; }
          s += blossom(x, y, 34, ['#ffb6cf', '#fff', '#ffe58a'][i % 3], i % 3 === 2 ? '#ff9ec4' : '#ffd36e');
        });
        return s;
      }
      case 'beret': return `<g transform="translate(560,62) rotate(14)">
          <ellipse cx="0" cy="0" rx="236" ry="64" fill="#ff6f91" stroke="#e24f74" stroke-width="4"/>
          <ellipse cx="-30" cy="-12" rx="150" ry="26" fill="#ff8fa9" opacity=".7"/>
          <rect x="-7" y="-82" width="14" height="24" rx="6" fill="#e24f74"/>${heart(110, 10, 1.3, '#fff', 'opacity=".9"')}</g>`;
      case 'santa': return `<path d="M246,112 C276,-18 452,-84 604,-62 C708,-46 784,2 808,62 L762,84 C724,44 694,48 694,110 Z" fill="#e8475f" stroke="#c93349" stroke-width="4" stroke-linejoin="round"/>
          <path d="M330,40 C400,-20 500,-40 600,-30" fill="none" stroke="#ff7a8c" stroke-width="10" stroke-linecap="round" opacity=".7"/>
          <path d="M226,124 Q471,8 716,124" fill="none" stroke="#fff" stroke-width="50" stroke-linecap="round"/>
          <path d="M226,124 Q471,8 716,124" fill="none" stroke="#efe4ea" stroke-width="50" stroke-linecap="round" stroke-dasharray="2 26"/>
          <circle cx="800" cy="66" r="36" fill="#fff" stroke="#efe4ea" stroke-width="4"/>`;
      case 'bearEar': {
        const e = `<circle cx="186" cy="118" r="78" fill="#b98a66" stroke="rgba(0,0,0,.15)" stroke-width="4"/><circle cx="186" cy="118" r="42" fill="#f3d2b6"/>`;
        return e + `<g transform="translate(942,0) scale(-1,1)">${e}</g>`;
      }
      case 'devil': {
        const h = `<path d="M282,80 Q244,22 258,-34 Q296,16 334,64 Z" fill="#9b6bea" stroke="#6f45bd" stroke-width="4" stroke-linejoin="round"/><path d="M270,40 Q266,10 262,-12" fill="none" stroke="#c9a9ff" stroke-width="6" stroke-linecap="round"/>`;
        return h + `<g transform="translate(942,0) scale(-1,1)">${h}</g>`;
      }
      case 'halo': return `<ellipse cx="471" cy="-38" rx="158" ry="34" fill="none" stroke="#fff3b0" stroke-width="34" opacity=".55"/>
          <ellipse cx="471" cy="-38" rx="158" ry="34" fill="none" stroke="#ffd65a" stroke-width="14"/>
          <ellipse cx="430" cy="-68" rx="40" ry="6" fill="#fff" opacity=".8"/>
          ${star5(660, -60, 14, '#ffe58a')}${star5(285, -20, 10, '#ffe58a')}`;
      case 'witch': return `<path d="M318,62 L468,-98 Q508,-80 520,-52 L618,62 Z" fill="#5b3f8c" stroke="#3f2a66" stroke-width="4" stroke-linejoin="round"/>
          <path d="M332,46 Q471,70 606,46 L616,62 Q471,88 322,62 Z" fill="#ff8fb3"/>
          <ellipse cx="471" cy="72" rx="318" ry="50" fill="#5b3f8c" stroke="#3f2a66" stroke-width="4"/>
          <ellipse cx="471" cy="62" rx="160" ry="20" fill="#7353a8"/>
          ${star5(560, 20, 18, '#ffd65a')}${star5(420, -40, 9, '#ffe58a')}`;
      case 'phones': {
        const ear = `<path d="M262,86 L282,-6 L346,52 Z" fill="#ff9ec4" stroke="#e86c9a" stroke-width="4" stroke-linejoin="round"/><path d="M280,62 L288,20 L318,48 Z" fill="#fff"/>`;
        return `<path d="M86,380 C58,-120 884,-120 856,380" fill="none" stroke="#ff9ec4" stroke-width="36" stroke-linecap="round"/>
          <path d="M86,380 C58,-120 884,-120 856,380" fill="none" stroke="#ffd0e2" stroke-width="10" stroke-linecap="round"/>
          ${ear}<g transform="translate(942,0) scale(-1,1)">${ear}</g>
          <g><ellipse cx="66" cy="440" rx="58" ry="84" fill="#ff9ec4" stroke="#e86c9a" stroke-width="5"/><ellipse cx="74" cy="440" rx="32" ry="56" fill="#fff"/>${heart(74, 432, 1.3, '#ff8fb3')}</g>
          <g><ellipse cx="876" cy="440" rx="58" ry="84" fill="#ff9ec4" stroke="#e86c9a" stroke-width="5"/><ellipse cx="868" cy="440" rx="32" ry="56" fill="#fff"/>${heart(868, 432, 1.3, '#ff8fb3')}</g>`;
      }
      case 'maid': {
        let lace = '';
        for (let k = 0; k <= 18; k++) { const u = k / 18, x = (1 - u) * (1 - u) * 150 + 2 * u * (1 - u) * 471 + u * u * 792, y = (1 - u) * (1 - u) * 196 + 2 * u * (1 - u) * (-26) + u * u * 196; lace += `<circle cx="${x.toFixed(1)}" cy="${(y - 22).toFixed(1)}" r="13" fill="#fff" stroke="#f2c6d6" stroke-width="2.5"/>`; }
        const bow = `<g transform="translate(150,196) rotate(-30)"><path d="M0,0 C-20,-34 -60,-22 -52,6 C-46,28 -16,16 0,0Z M0,0 C20,-34 60,-22 52,6 C46,28 16,16 0,0Z" fill="#2f2a3a"/><circle r="10" fill="#4a4258"/></g>`;
        return lace + `<path d="M150,196 Q471,-26 792,196" fill="none" stroke="#fff" stroke-width="34" stroke-linecap="round"/>
          <path d="M150,196 Q471,-26 792,196" fill="none" stroke="#2f2a3a" stroke-width="7" stroke-linecap="round" transform="translate(0,14)"/>
          ${heart(471, 62, 1.6, '#ff8fb3')}` + bow + `<g transform="translate(942,0) scale(-1,1)">${bow}</g>`;
      }
    }
    return '';
  }

  const ACCESSORIES = [
    { id: 'star', name: '星星发卡', slot: 'clips' },
    { id: 'berry', name: '草莓发夹', slot: 'clips' },
    { id: 'glasses', name: '圆圆眼镜', slot: 'faceAcc' },
    { id: 'hearts', name: '爱心腮红', slot: 'faceAcc' },
    { id: 'pearl', name: '珍珠项链', slot: 'neck' },
    { id: 'orange', name: '橘子徽章', slot: 'badge' },
    { id: 'wings', name: '天使翅膀', slot: 'wings' }
  ];
  function accSVG(id) {
    switch (id) {
      case 'berry': return strawberry(205, 382, 2.3, -22) + strawberry(250, 352, 1.6, 15);
      case 'glasses': return `<g fill="rgba(255,255,255,.14)" stroke="#ff6fa0" stroke-width="10"><circle cx="362" cy="631" r="98"/><circle cx="581" cy="619" r="98"/></g>
          <path d="M458,618 Q471,600 484,614" fill="none" stroke="#ff6fa0" stroke-width="9" stroke-linecap="round"/>
          <path d="M265,628 L200,612 M678,616 L742,600" stroke="#ff6fa0" stroke-width="9" stroke-linecap="round"/>
          <path d="M318,575 Q340,560 362,566" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".8"/>`;
      case 'hearts': return heart(288, 702, 1.5, '#ff8fb3', 'opacity=".9"') + heart(662, 690, 1.5, '#ff8fb3', 'opacity=".9"');
      case 'pearl': {
        let s = '';
        for (let x = 378; x <= 568; x += 15) s += `<circle cx="${x}" cy="${chinY(x) + 14}" r="8" fill="#fff" stroke="#ebc9d6" stroke-width="2"/><circle cx="${x - 2.5}" cy="${chinY(x) + 11.5}" r="2.4" fill="#fff" stroke="none"/>`;
        return s + heart(472, 790, 1.3, '#ff8fb3', 'stroke="#e86c9a" stroke-width="1.5"');
      }
      case 'wings': {
        const w = `<path d="M335,782 C262,690 140,668 104,740 C134,752 120,790 156,800 C130,820 146,852 192,846 C196,872 244,876 335,826 Z" fill="#fff" stroke="#f7b6cc" stroke-width="5" stroke-linejoin="round"/>
          <path d="M300,770 C240,724 176,716 150,744 M300,796 C240,780 190,790 172,806 M300,816 C260,820 230,834 214,846" fill="none" stroke="#fbd2e1" stroke-width="5" stroke-linecap="round"/>`;
        return w + `<g transform="translate(942,0) scale(-1,1)">${w}</g>`;
      }
    }
    return '';
  }

  /* ================= 新头饰 / 新饰品 / 连体衣耳朵 ================= */
  function bowAt(x, y, rot, sc, c, cd) {
    return `<g transform="translate(${x},${y}) rotate(${rot}) scale(${sc})">
      <path d="M0,0 C-40,-62 -112,-44 -98,10 C-88,52 -30,32 0,0Z" fill="${c}" stroke="${cd}" stroke-width="3"/>
      <path d="M0,0 C40,-62 112,-44 98,10 C88,52 30,32 0,0Z" fill="${c}" stroke="${cd}" stroke-width="3"/>
      <path d="M-8,8 L-34,70 L-18,62 L-8,76 Z M8,8 L34,70 L18,62 L8,76 Z" fill="${c}" stroke="${cd}" stroke-width="3" stroke-linejoin="round"/>
      <ellipse cx="0" cy="2" rx="17" ry="20" fill="${shade(c, .12)}" stroke="${cd}" stroke-width="3"/></g>`;
  }
  const BAND = 'M150,196 Q471,-26 792,196';
  const mirrorG = s => s + `<g transform="translate(942,0) scale(-1,1)">${s}</g>`;
  function butterfly(x, y, sc, c) {
    return `<g transform="translate(${x},${y}) scale(${sc})"><path d="M0,0 C-30,-40 -62,-20 -50,6 C-62,20 -40,44 0,8 C40,44 62,20 50,6 C62,-20 30,-40 0,0Z" fill="${c}" stroke="${shade(c, -.25)}" stroke-width="3"/><ellipse rx="5" ry="16" fill="${shade(c, -.35)}"/><circle cx="-26" cy="-6" r="6" fill="#fff" opacity=".8"/><circle cx="26" cy="-6" r="6" fill="#fff" opacity=".8"/></g>`;
  }
  const NEW_HEAD = [
    ['bow_red', '丝绒红蝴蝶结', 'front', () => bowAt(705, 118, 22, 1.25, '#d9374f', '#a8253a')],
    ['bow_black', '黑色缎带结', 'front', () => bowAt(705, 118, 22, 1.2, '#2e2a33', '#15131a')],
    ['bow_mint', '薄荷蝴蝶结', 'front', () => bowAt(240, 118, -22, 1.2, '#9fe3c9', '#6cc4a4')],
    ['bow_lav', '香芋大蝴蝶结', 'front', () => bowAt(471, 18, 0, 1.45, '#cdb8ff', '#a68ae6')],
    ['bow_double', '双马尾小蝴蝶结', 'front', () => bowAt(170, 200, -30, .8, '#ff8fb3', '#e25d8f') + bowAt(772, 200, 30, .8, '#ff8fb3', '#e25d8f')],
    ['band_pearl', '珍珠发箍', 'front', () => `<path d="${BAND}" fill="none" stroke="#fff6fb" stroke-width="26" stroke-linecap="round"/>` + Array.from({ length: 17 }, (_, k) => { const u = k / 16, x = (1 - u) * (1 - u) * 150 + 2 * u * (1 - u) * 471 + u * u * 792, y = (1 - u) * (1 - u) * 196 + 2 * u * (1 - u) * (-26) + u * u * 196; return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="13" fill="#fff" stroke="#e8d6de" stroke-width="2.5"/><circle cx="${(x - 4).toFixed(1)}" cy="${(y - 4).toFixed(1)}" r="4" fill="#fff"/>`; }).join('')],
    ['band_velvet', '黑丝绒发箍', 'front', () => `<path d="${BAND}" fill="none" stroke="#2e2a33" stroke-width="34" stroke-linecap="round"/><path d="${BAND}" fill="none" stroke="#4a4452" stroke-width="8" stroke-linecap="round" transform="translate(0,-8)"/>`],
    ['band_knot', '打结发箍', 'front', () => `<path d="${BAND}" fill="none" stroke="#ff9ec4" stroke-width="40" stroke-linecap="round"/><ellipse cx="471" cy="66" rx="46" ry="34" fill="#ff8fb3" stroke="#e86c9a" stroke-width="4"/><path d="M440,52 Q471,72 502,52" fill="none" stroke="#e86c9a" stroke-width="4"/>`],
    ['band_star', '星星发箍', 'front', () => `<path d="${BAND}" fill="none" stroke="#ffd36e" stroke-width="16" stroke-linecap="round"/>` + [[250, 120], [360, 60], [471, 45], [582, 60], [692, 120]].map((q, i) => star5(q[0], q[1] - 6, i === 2 ? 36 : 26, '#ffe58a')).join('')],
    ['beret_black', '黑色贝雷帽', 'front', () => `<g transform="translate(560,62) rotate(14)"><ellipse rx="236" ry="64" fill="#2e2a33" stroke="#15131a" stroke-width="4"/><ellipse cx="-30" cy="-12" rx="150" ry="26" fill="#423c49"/><rect x="-7" y="-82" width="14" height="24" rx="6" fill="#15131a"/></g>`],
    ['beret_cream', '奶油贝雷帽', 'front', () => `<g transform="translate(380,62) rotate(-14)"><ellipse rx="236" ry="64" fill="#f5ead7" stroke="#d9c5a4" stroke-width="4"/><ellipse cx="30" cy="-12" rx="150" ry="26" fill="#fff8ec"/><rect x="-7" y="-82" width="14" height="24" rx="6" fill="#d9c5a4"/>${heart(-110, 6, 1.2, '#ff9ec4')}</g>`],
    ['bucket', '渔夫帽', 'front', () => `<path d="M250,110 C260,-40 682,-40 692,110 Z" fill="#fff1d6" stroke="#e0c99a" stroke-width="4"/><ellipse cx="471" cy="118" rx="330" ry="52" fill="#fff1d6" stroke="#e0c99a" stroke-width="4"/><path d="M262,96 Q471,120 680,96" fill="none" stroke="#ff9ec4" stroke-width="14"/>${blossom(640, 70, 34, '#ffb3cb')}`],
    ['cap', '甜酷棒球帽', 'front', () => `<path d="M230,130 C230,-60 712,-60 712,130 Z" fill="#ff8fb3" stroke="#e25d8f" stroke-width="4"/><path d="M640,120 Q800,96 880,146 Q790,170 640,148 Z" fill="#ff6f9a" stroke="#e25d8f" stroke-width="4"/><circle cx="471" cy="-28" r="12" fill="#e25d8f"/><path d="M471,-20 L471,126 M350,0 Q330,60 330,126 M592,0 Q612,60 612,126" stroke="#e25d8f" stroke-width="3" fill="none" opacity=".6"/>${textPrint('NIE', 92, '#fff', 40).replace('x="472"', 'x="471"')}`],
    ['beanie', '针织毛线帽', 'front', () => `<path d="M170,150 C170,-120 772,-120 772,150 Z" fill="#cdb8ff"/>${Array.from({ length: 14 }, (_, i) => `<line x1="${220 + i * 39}" y1="${-30 + Math.abs(i - 6.5) * 10}" x2="${220 + i * 39}" y2="110" stroke="#b39ff0" stroke-width="6"/>`).join('')}<rect x="160" y="96" width="622" height="62" rx="30" fill="#b39ff0"/>${Array.from({ length: 16 }, (_, i) => `<line x1="${185 + i * 38}" y1="104" x2="${185 + i * 38}" y2="150" stroke="#9d86e3" stroke-width="5"/>`).join('')}<circle cx="471" cy="-98" r="52" fill="#fff"/><circle cx="455" cy="-112" r="14" fill="#f4eeff"/>`],
    ['straw', '度假草帽', 'front', () => `<ellipse cx="471" cy="108" rx="430" ry="72" fill="#f6dc9a" stroke="#d9b763" stroke-width="4"/><path d="M270,104 C280,-50 662,-50 672,104 Z" fill="#f6dc9a" stroke="#d9b763" stroke-width="4"/><path d="M272,82 Q471,108 670,82 L672,106 Q471,130 270,106 Z" fill="#ff8fb3"/>${bowAt(660, 92, 10, .55, '#ff8fb3', '#e25d8f')}`],
    ['minitop', '迷你小礼帽', 'front', () => `<g transform="translate(650,60) rotate(16)"><ellipse rx="120" ry="26" fill="#2e2a33"/><rect x="-74" y="-120" width="148" height="122" rx="10" fill="#2e2a33"/><rect x="-74" y="-36" width="148" height="22" fill="#ff8fb3"/><ellipse cy="-120" rx="74" ry="16" fill="#3d3844"/>${blossom(50, -26, 24, '#fff')}</g>`],
    ['sailorhat', '水手小帽', 'front', () => `<g transform="translate(560,40) rotate(12)"><path d="M-150,40 C-150,-60 150,-60 150,40 Z" fill="#fff" stroke="#d6dcef" stroke-width="4"/><rect x="-156" y="18" width="312" height="40" rx="18" fill="#3b4a8c"/>${star5(0, -8, 22, '#ffd36e')}<path d="M120,50 L150,110 L132,104 M136,50 L172,100" stroke="#3b4a8c" stroke-width="10" stroke-linecap="round"/></g>`],
    ['fox_ear', '狐狸耳', 'back', () => mirrorG(`<path d="M80,206 L84,-20 L270,110 Z" fill="#ffa25c" stroke="#e8823a" stroke-width="4" stroke-linejoin="round"/><path d="M118,172 L120,40 L222,114 Z" fill="#fff4e8"/>`)],
    ['panda_ear', '熊猫耳', 'back', () => mirrorG(`<circle cx="186" cy="118" r="80" fill="#2e2a33"/><circle cx="186" cy="118" r="36" fill="#4a4452"/>`)],
    ['sheep_horn', '小羊角', 'front', () => mirrorG(`<path d="M200,190 C110,200 90,100 150,80 C210,62 240,140 190,150 C160,156 154,118 176,112" fill="none" stroke="#f2dcc0" stroke-width="30" stroke-linecap="round"/><path d="M200,190 C110,200 90,100 150,80 C210,62 240,140 190,150" fill="none" stroke="#dcbf9a" stroke-width="5" stroke-dasharray="4 10"/>`)],
    ['mouse_ear', '圆圆鼠耳', 'back', () => mirrorG(`<circle cx="200" cy="40" r="104" fill="#3a3640"/><circle cx="200" cy="40" r="54" fill="#ffb3cb"/>`) + bowAt(471, 30, 0, .9, '#ff4f6d', '#c7354a')],
    ['dog_ear', '垂耳小狗耳', 'front', () => mirrorG(`<path d="M150,110 C60,120 40,260 60,360 C80,420 150,380 170,300 C190,220 210,150 150,110Z" fill="#c99b76" stroke="#a87a58" stroke-width="4"/><path d="M130,170 C90,200 86,280 96,330" fill="none" stroke="#e8c4a2" stroke-width="10" stroke-linecap="round"/>`)],
    ['tiara', '水钻小皇冠', 'front', () => `<path d="M330,90 L350,20 L400,60 L471,-20 L542,60 L592,20 L612,90 Q471,110 330,90Z" fill="#e6ecff" stroke="#9fb0e0" stroke-width="4" stroke-linejoin="round"/>${[[350, 22, '#ff8fb3'], [471, -18, '#7fc8ff'], [592, 22, '#ff8fb3']].map(q => `<circle cx="${q[0]}" cy="${q[1]}" r="11" fill="${q[2]}" stroke="#fff" stroke-width="3"/>`).join('')}${heart(471, 50, 1.2, '#b28bff')}`],
    ['star_crown', '星星王冠', 'front', () => `<path d="M300,100 Q471,70 642,100" fill="none" stroke="#ffd36e" stroke-width="16" stroke-linecap="round"/>` + [[320, 60, 28], [395, 34, 34], [471, 10, 46], [547, 34, 34], [622, 60, 28]].map(q => star5(q[0], q[1], q[2], '#ffe58a')).join('') + star5(471, 10, 20, '#fff6c2')],
    ['sakura', '樱花发饰', 'front', () => [[690, 120, 40], [748, 170, 30], [640, 160, 26], [770, 104, 22]].map(q => blossom(q[0], q[1], q[2], '#ffc4d8', '#ff8fb3')).join('')],
    ['daisy_crown', '雏菊花环', 'front', () => { let s = ''; for (let k = 0; k <= 10; k++) { const x = 140 + k * 66, y = domeY(x) + 22; s += blossom(x, y, 30, '#ffffff', '#ffd36e'); } return s; }],
    ['rose', '玫瑰发饰', 'front', () => `<g transform="translate(720,140)"><circle r="46" fill="#e94a5c"/><path d="M-30,-6 C-20,-34 22,-34 30,-6 M-20,10 C-10,-12 16,-12 22,8 M-8,16 C0,4 10,6 12,16" fill="none" stroke="#b8293e" stroke-width="5" stroke-linecap="round"/><ellipse cx="-50" cy="34" rx="30" ry="14" fill="#62c98a" transform="rotate(30 -50 34)"/><ellipse cx="46" cy="40" rx="28" ry="12" fill="#62c98a" transform="rotate(-30 46 40)"/></g>`],
    ['butterfly', '蝴蝶发夹', 'front', () => butterfly(700, 130, 1.1, '#9ad7ff') + butterfly(770, 200, .7, '#ffb3cb')],
    ['cherry_clip', '樱桃发夹', 'front', () => `<g transform="translate(700,130) scale(2)">${emblem('cherry', 0, 0, '#ff4f6d')}</g>`],
    ['heart_clips', '爱心发夹排', 'front', () => [[640, 150], [690, 176], [740, 206]].map((q, i) => `<rect x="${q[0] - 30}" y="${q[1] - 6}" width="60" height="12" rx="6" fill="${['#ff8fb3', '#ffd36e', '#9ad7ff'][i]}" transform="rotate(30 ${q[0]} ${q[1]})"/>` + heart(q[0], q[1] - 14, 1.1, ['#ff6f9a', '#ffbe4d', '#6fb8f0'][i])).join('')]
  ];

  /* 耳饰：挂在左右耳垂上（左耳垂约在 118,700） */
  const EARX = 120, EARY = 700;
  const earPair = s => s + `<g transform="translate(940,0) scale(-1,1)">${s}</g>`;
  const hook = (c = '#e9c45a') => `<path d="M${EARX},${EARY - 10} q0,14 0,18" stroke="${c}" stroke-width="4" fill="none" stroke-linecap="round"/>`;
  const NEW_ACC = [
    ['ear_pearl', '珍珠耳钉', 'ears', 'ear', () => earPair(`<circle cx="${EARX}" cy="${EARY - 6}" r="13" fill="#fff" stroke="#e8d6de" stroke-width="3"/><circle cx="${EARX - 4}" cy="${EARY - 10}" r="4" fill="#fff"/>`)],
    ['ear_heart', '爱心耳钉', 'ears', 'ear', () => earPair(heart(EARX, EARY - 18, 1.2, '#ff6f9a', 'stroke="#e25d8f" stroke-width="1.5"'))],
    ['ear_star', '星星耳钉', 'ears', 'ear', () => earPair(star5(EARX, EARY - 6, 15, '#ffd36e'))],
    ['ear_hoop_gold', '金色大圈耳环', 'ears', 'ear', () => earPair(`<circle cx="${EARX}" cy="${EARY + 30}" r="32" fill="none" stroke="#e9c45a" stroke-width="7"/>`)],
    ['ear_hoop_silver', '银色小圈耳环', 'ears', 'ear', () => earPair(`<circle cx="${EARX}" cy="${EARY + 14}" r="17" fill="none" stroke="#c0c4d6" stroke-width="6"/><circle cx="${EARX}" cy="${EARY + 31}" r="5" fill="#fff"/>`)],
    ['ear_berry', '草莓耳坠', 'ears', 'ear', () => earPair(hook() + strawberry(EARX, EARY + 14, .9))],
    ['ear_cherry', '樱桃耳坠', 'ears', 'ear', () => earPair(hook('#5cc27e') + `<g transform="translate(${EARX},${EARY + 22}) scale(.9)">${emblem('cherry', 0, 0, '#ff4f6d')}</g>`)],
    ['ear_bow', '蝴蝶结耳坠', 'ears', 'ear', () => earPair(hook() + bowAt(EARX, EARY + 22, 0, .35, '#ff8fb3', '#e25d8f'))],
    ['ear_moon', '星月耳坠', 'ears', 'ear', () => earPair(hook() + `<path d="M${EARX},${EARY + 8} v14" stroke="#e9c45a" stroke-width="3"/><path transform="translate(${EARX},${EARY + 36}) scale(.8)" d="M0,-18 A18,18 0 1,0 14,10 A14,14 0 1,1 0,-18Z" fill="#ffe58a" stroke="#e9bf45" stroke-width="2"/>` + star5(EARX + 14, EARY + 58, 8, '#ffe58a'))],
    ['ear_tassel', '流苏耳坠', 'ears', 'ear', () => earPair(hook() + `<circle cx="${EARX}" cy="${EARY + 12}" r="7" fill="#e9c45a"/>` + Array.from({ length: 5 }, (_, i) => `<line x1="${EARX - 8 + i * 4}" y1="${EARY + 18}" x2="${EARX - 12 + i * 6}" y2="${EARY + 66}" stroke="#ff8fb3" stroke-width="3" stroke-linecap="round"/>`).join(''))],
    ['ear_drop', '蓝色水滴耳坠', 'ears', 'ear', () => earPair(hook('#c0c4d6') + `<path d="M${EARX},${EARY + 10} C${EARX + 18},${EARY + 34} ${EARX + 16},${EARY + 52} ${EARX},${EARY + 54} C${EARX - 16},${EARY + 52} ${EARX - 18},${EARY + 34} ${EARX},${EARY + 10}Z" fill="#9ad7ff" stroke="#6fb8f0" stroke-width="3"/><circle cx="${EARX - 4}" cy="${EARY + 38}" r="4" fill="#fff"/>`)],
    ['ear_flower', '小雏菊耳夹', 'ears', 'ear', () => earPair(blossom(EARX, EARY - 4, 22, '#ffffff', '#ffd36e'))],
    ['ear_bell', '小铃铛耳坠', 'ears', 'ear', () => earPair(hook() + `<path d="M${EARX - 14},${EARY + 38} C${EARX - 14},${EARY + 10} ${EARX + 14},${EARY + 10} ${EARX + 14},${EARY + 38} Z" fill="#ffd36e" stroke="#e0a03a" stroke-width="3"/><circle cx="${EARX}" cy="${EARY + 40}" r="5" fill="#e0a03a"/>`)],
    ['ear_candy', '糖果耳坠', 'ears', 'ear', () => earPair(hook() + `<circle cx="${EARX}" cy="${EARY + 30}" r="15" fill="#fff"/><path d="M${EARX - 15},${EARY + 30} a15,15 0 0 1 30,0" fill="#ff8fb3"/><path d="M${EARX - 22},${EARY + 22} l-8,-8 v16z M${EARX + 22},${EARY + 22} l8,-8 v16z" fill="#9ad7ff"/>`)],
    ['neck_goldheart', '金色爱心项链', 'neck', 'neck', () => chainLine(392, 784, 552, 784, 34, '#e9c45a') + heart(472, 808, 1.1, '#e9c45a', 'stroke="#c9a33a" stroke-width="2"')],
    ['neck_velvet', '丝绒颈链', 'neck', 'neck', () => `<path d="M368,778 Q472,802 576,778" fill="none" stroke="#2e2a33" stroke-width="12" stroke-linecap="round"/><circle cx="472" cy="800" r="8" fill="#fff" stroke="#e8d6de" stroke-width="2"/>`],
    ['neck_bow', '蝴蝶结颈带', 'neck', 'neck', () => `<path d="M368,778 Q472,802 576,778" fill="none" stroke="#ff8fb3" stroke-width="12" stroke-linecap="round"/>` + bowAt(472, 794, 0, .4, '#ff6f9a', '#e25d8f')],
    ['neck_star', '星星项链', 'neck', 'neck', () => chainLine(392, 784, 552, 784, 34, '#c0c4d6') + star5(472, 822, 14, '#ffe58a')],
    ['neck_clover', '四叶草项链', 'neck', 'neck', () => chainLine(392, 784, 552, 784, 34, '#e9c45a') + `<g transform="translate(472,822) scale(.6)">${emblem('clover', 0, 0, '#62c98a')}</g>`],
    ['neck_layer', '叠戴银链', 'neck', 'neck', () => chainLine(392, 782, 552, 782, 24, '#c0c4d6') + chainLine(380, 782, 564, 782, 46, '#c0c4d6')],
    ['face_sun', '爱心墨镜', 'faceAcc', 'face', () => `<path d="M300,606 L210,592 M642,594 L732,580" stroke="#ff6f9a" stroke-width="9" stroke-linecap="round"/>` + heart(362, 576, 6.2, '#2e2a33', 'opacity=".9" stroke="#ff6f9a" stroke-width="1.4"') + heart(581, 564, 6.2, '#2e2a33', 'opacity=".9" stroke="#ff6f9a" stroke-width="1.4"') + `<path d="M440,620 Q471,600 502,616" fill="none" stroke="#ff6f9a" stroke-width="9"/><ellipse cx="330" cy="610" rx="18" ry="8" fill="#fff" opacity=".35"/><ellipse cx="549" cy="598" rx="18" ry="8" fill="#fff" opacity=".35"/>`],
    ['face_star', '星星脸贴', 'faceAcc', 'sticker', () => star5(700, 676, 18, '#ffd36e') + star5(728, 712, 10, '#ff9ec4') + star5(686, 716, 8, '#9ad7ff')],
    ['face_freckle', '可爱雀斑', 'faceAcc', 'sticker', () => [[258, 690], [278, 676], [292, 700], [650, 678], [670, 664], [684, 688]].map(q => `<circle cx="${q[0]}" cy="${q[1]}" r="4" fill="#d9967c" opacity=".75"/>`).join('')],
    ['face_heart_tattoo', '爱心贴纸', 'faceAcc', 'sticker', () => heart(230, 650, 1.4, '#ff6f9a') + heart(256, 680, .8, '#ff9ec4')],
    ['clip_heart', '爱心发夹', 'clips', '', () => [[230, 300], [270, 270]].map(q => heart(q[0], q[1], 2.2, '#ff6f9a', 'stroke="#e25d8f" stroke-width="1"')).join('')],
    ['clip_pearl', '珍珠一字夹', 'clips', '', () => [[640, 220], [680, 250]].map(q => `<line x1="${q[0] - 50}" y1="${q[1] - 18}" x2="${q[0] + 50}" y2="${q[1] + 18}" stroke="#e9c45a" stroke-width="7" stroke-linecap="round"/>` + [-30, -10, 10, 30].map(d => `<circle cx="${q[0] + d}" cy="${q[1] + d * .36}" r="9" fill="#fff" stroke="#e8d6de" stroke-width="2"/>`).join('')).join('')],
    ['clip_butterfly', '小蝴蝶夹', 'clips', '', () => butterfly(230, 300, .8, '#cdb8ff') + butterfly(276, 256, .55, '#ffb3cb')],
    ['clip_moon', '星月发夹', 'clips', '', () => `<path transform="translate(700,230) scale(1.6)" d="M0,-18 A18,18 0 1,0 14,10 A14,14 0 1,1 0,-18Z" fill="#ffe58a" stroke="#e9bf45" stroke-width="2"/>` + star5(746, 196, 16, '#ffe58a')],
    ['bag_bear', '小熊斜挎包', 'bag', 'bag', () => `<path d="M352,782 L560,880" stroke="#c99b76" stroke-width="7" stroke-linecap="round"/>` + emblem('bear', 566, 892, '#c99b76').replace('translate(566,892)', 'translate(566,892) scale(1.3)')],
    ['bag_heart', '爱心小包', 'bag', 'bag', () => `<path d="M352,782 L556,878" stroke="#ff8fb3" stroke-width="6" stroke-linecap="round"/>` + heart(562, 866, 2.6, '#ff8fb3', 'stroke="#e25d8f" stroke-width="1.2"') + `<circle cx="562" cy="892" r="5" fill="#ffd36e"/>`]
  ];
  NEW_HEAD.forEach(h => HEADWEAR.push({ id: h[0], name: h[1], layer: h[2], svg: h[3] }));
  NEW_ACC.forEach(a => ACCESSORIES.push({ id: a[0], name: a[1], slot: a[2], group: a[3], svg: a[4] }));
  ACCESSORIES.forEach(a => { if (a.id === 'pearl') a.group = 'neck'; if (a.id === 'glasses') a.group = 'face'; });
  const ACC_CROPS = { ears: { x: -10, y: 690, w: 270, h: 270 }, neck: { x: 270, y: 760, w: 400, h: 400 }, faceAcc: { x: 150, y: 470, w: 650, h: 650 }, clips: { x: 120, y: 120, w: 720, h: 720 }, bag: { x: 300, y: 800, w: 420, h: 420 } };

  /* 连体衣耳朵（随衣服颜色） */
  function onesieEars(kind, c) {
    const d = shade(c, -.2);
    switch (kind) {
      case 'bunny': return mirrorG(`<g transform="rotate(-12 330 60)"><ellipse cx="330" cy="-30" rx="50" ry="120" fill="${c}" stroke="${d}" stroke-width="4"/><ellipse cx="330" cy="-20" rx="24" ry="86" fill="#ffc4d8"/></g>`);
      case 'round': return mirrorG(`<circle cx="186" cy="118" r="78" fill="${c}" stroke="${d}" stroke-width="4"/><circle cx="186" cy="118" r="38" fill="${shade(c, .45)}"/>`);
      case 'panda': return mirrorG(`<circle cx="186" cy="118" r="80" fill="#2e2a33"/>`);
      case 'pig': return mirrorG(`<path d="M120,190 L150,30 L290,130 Z" fill="${c}" stroke="${d}" stroke-width="4" stroke-linejoin="round"/><path d="M150,160 L166,70 L246,126 Z" fill="#ff9fb6"/>`);
      case 'fox': return mirrorG(`<path d="M80,206 L84,-20 L270,110 Z" fill="${c}" stroke="${d}" stroke-width="4" stroke-linejoin="round"/><path d="M118,172 L120,40 L222,114 Z" fill="#fff4e8"/>`);
      case 'cat': return mirrorG(`<path d="M92,196 L112,8 L258,112 Z" fill="${c}" stroke="${d}" stroke-width="4" stroke-linejoin="round"/><path d="M128,166 L136,58 L216,118 Z" fill="#ffb3cb"/>`);
      case 'frog': return mirrorG(`<circle cx="300" cy="40" r="74" fill="${c}" stroke="${d}" stroke-width="4"/><circle cx="300" cy="40" r="42" fill="#fff"/><circle cx="306" cy="46" r="20" fill="#3a3a3a"/><circle cx="298" cy="38" r="7" fill="#fff"/>`);
      case 'sheep': return mirrorG(`<ellipse cx="150" cy="200" rx="70" ry="34" fill="${shade(c, -.06)}" stroke="${d}" stroke-width="4" transform="rotate(-24 150 200)"/><ellipse cx="150" cy="200" rx="40" ry="16" fill="#ffd6e0" transform="rotate(-24 150 200)"/>`);
      case 'chick': return `<path d="M450,30 C430,-40 470,-60 471,-10 C474,-60 520,-40 492,30 Z" fill="${c}" stroke="${d}" stroke-width="4"/>`;
    }
    return '';
  }
  const ONESIE_EARS = { bunnysuit: ['bunny', '#ffffff'], kitty: ['cat', '#d9d4e6'], bear: ['round', '#b98a66'], s_panda: ['panda', '#fff'], s_frog: ['frog', '#a6e3a1'], s_chick: ['chick', '#ffe27a'], s_pig: ['pig', '#ffc4d0'], s_fox: ['fox', '#ffb070'], s_sheep: ['sheep', '#fffaf0'], s_bunny_onesie: ['bunny', '#ffe0ea'], s_cute_kitten: ['cat', '#ffe0ea'], s_cute_strawbear: ['round', '#ffb3cb'], s_cute_pudding: ['round', '#c99b76'] };
  /* 小恐龙换成兔兔连体衣 */
  (() => {
    const i = OUTFITS.findIndex(o => o.id === 'dino');
    const b = makeBottom({ key: 'bunnyob', kind: 'pants', c: '#ffe0ea', trim: '#ffb3cb', emb: 'carrot', embX: 560, embY: 924 });
    const t = makeTop({ key: 'bunnyot', c: '#ffe0ea', neck: 'hood', emb: 'bunny', embC: '#ff9ec4', trim: '#ffb3cb', rib: 'line' });
    const o = { id: 's_bunny_onesie', name: '软萌兔兔连体衣', fit: b.fit + t.fit, over: b.over + t.over + b.front };
    if (i >= 0) OUTFITS.splice(i, 1, o); else OUTFITS.push(o);
  })();
  OUTFITS.forEach(o => { const e = ONESIE_EARS[o.id]; if (e) o.ears = onesieEars(e[0], e[1]); });

  /* ===== v10：重画 6 套时髦款（参考 20cm 棉花娃娃娃衣：泡泡袖、娃娃领、小香风毛呢、流苏、珍珠） ===== */
  const cuff = (col, w = 11) => `<ellipse cx="300" cy="817" rx="57" ry="53" fill="none" stroke="${col}" stroke-width="${w}"/><ellipse cx="640" cy="817" rx="57" ry="53" fill="none" stroke="${col}" stroke-width="${w}"/>`;
  const puff = (col, edge) => [[-1, 330], [1, 614]].map(([d, x]) => `<path d="M${x},770 Q${x - d * 44},768 ${x - d * 52},800 Q${x - d * 40},826 ${x - d * 6},814 Z" fill="${col}" stroke="${edge}" stroke-width="3" stroke-linejoin="round"/><path d="M${x - d * 14},778 Q${x - d * 30},792 ${x - d * 22},812" fill="none" stroke="${edge}" stroke-width="2" opacity=".6"/>`).join('');
  const pan = (col, edge, w = 3) => `<path d="M472,790 Q440,812 402,800 Q382,790 392,774 Q432,788 472,790Z" fill="${col}" stroke="${edge}" stroke-width="${w}" stroke-linejoin="round"/><path d="M472,790 Q504,812 542,800 Q562,790 552,774 Q512,788 472,790Z" fill="${col}" stroke="${edge}" stroke-width="${w}" stroke-linejoin="round"/>`;
  const pearls = (pts, r = 5.5) => pts.map(q => `<circle cx="${q[0]}" cy="${q[1]}" r="${r}" fill="#fffaf2" stroke="#e6d6c2" stroke-width="1.6"/><circle cx="${q[0] - r * .35}" cy="${q[1] - r * .35}" r="${r * .3}" fill="#fff"/>`).join('');
  const arc = (x1, x2, y, sag, n) => Array.from({ length: n }, (_, i) => { const u = i / (n - 1); return [x1 + (x2 - x1) * u, y + Math.sin(u * Math.PI) * sag]; });
  const bigBow = (x, y, col, s = 1) => `<g transform="translate(${x},${y}) scale(${s})"><path d="M0,0 C-10,-20 -40,-24 -42,-4 C-44,14 -16,14 0,0Z M0,0 C10,-20 40,-24 42,-4 C44,14 16,14 0,0Z" fill="${col}" stroke="${shade(col, -.3)}" stroke-width="2.5" stroke-linejoin="round"/><path d="M-4,4 L-16,34 L-6,30 L-2,38 Z M4,4 L16,34 L6,30 L2,38Z" fill="${col}" stroke="${shade(col, -.3)}" stroke-width="2.5" stroke-linejoin="round"/><path d="M-30,-8 Q-20,-12 -10,-4 M30,-8 Q20,-12 10,-4" stroke="#fff" stroke-width="2.5" fill="none" opacity=".5" stroke-linecap="round"/><ellipse rx="8" ry="9" fill="${shade(col, -.12)}" stroke="${shade(col, -.3)}" stroke-width="2"/></g>`;
  const fringe = (x1, x2, y, col, len = 10) => Array.from({ length: Math.round((x2 - x1) / 7) }, (_, i) => `<line x1="${x1 + i * 7}" y1="${y}" x2="${x1 + i * 7 + 1}" y2="${y + len + (i % 2) * 3}" stroke="${col}" stroke-width="2.4" stroke-linecap="round"/>`).join('');
  const butterflyPrint = (x, y, s, c1, c2) => `<g transform="translate(${x},${y}) scale(${s})"><path d="M0,0 C-6,-26 -34,-30 -34,-10 C-34,2 -16,4 0,0Z M0,0 C6,-26 34,-30 34,-10 C34,2 16,4 0,0Z" fill="${c1}" stroke="${shade(c1, -.25)}" stroke-width="2"/><path d="M0,0 C-4,14 -24,22 -24,10 C-24,2 -12,0 0,0Z M0,0 C4,14 24,22 24,10 C24,2 12,0 0,0Z" fill="${c2}" stroke="${shade(c2, -.25)}" stroke-width="2"/><ellipse rx="3" ry="11" fill="#7b6aa8"/>${[[-22, -14], [22, -14], [-14, 10], [14, 10]].map(q => `<circle cx="${q[0]}" cy="${q[1]}" r="2.6" fill="#fff"/>`).join('')}</g>`;
  const tweedPat = (key, base, a, b) => `<defs><pattern id="ID_${key}" width="36" height="30" patternUnits="userSpaceOnUse"><rect width="36" height="30" fill="${base}"/><path d="M2,6 h10 M20,6 h12 M8,16 h14 M26,16 h8 M0,25 h8 M14,25 h12" stroke="${a}" stroke-width="3.4" stroke-linecap="round" opacity=".85"/><path d="M15,2 v6 M31,10 v6 M4,12 v6 M22,20 v6" stroke="#fff" stroke-width="3" stroke-linecap="round"/><path d="M26,1 v4 M10,20 v4" stroke="${b}" stroke-width="2.6" stroke-linecap="round"/></pattern></defs>`;

  const REDESIGN = {
    /* 韩系甜酷：白色泡泡袖衬衫 + 黑色缎面大蝴蝶结 + 黑粉格纹背带百褶裙 */
    s_sweetcool: (() => {
      const plaid = pat('plaid', '#3a3540', '#ff9ec4', 'swc');
      const hem = 944, flare = 40;
      const fit = `<rect x="0" y="750" width="950" height="160" fill="#ffffff"/><path d="M0,780 H950 M0,812 H950 M0,844 H950" stroke="#f3eef4" stroke-width="2"/>` + cuff('#3a3540', 9) + cuff('#ffffff', 4);
      const over = puff('#ffffff', '#d9d0dc') + pan('#ffffff', '#3a3540', 3.5) + plaid.defs +
        `<path d="M338,850 L606,850 L${606 + flare},${hem} Q472,${hem + 14} ${338 - flare},${hem} Z" fill="${plaid.fill}" stroke="#26222b" stroke-width="3" stroke-linejoin="round"/>` +
        Array.from({ length: 9 }, (_, i) => { const t = (i + 1) / 10; return `<line x1="${338 + 268 * t}" y1="856" x2="${338 - flare + (268 + flare * 2) * t}" y2="${hem + 6}" stroke="#1e1b22" stroke-width="2.4" opacity=".55"/>`; }).join('') +
        `<path d="M${338 - flare + 4},${hem - 4} Q472,${hem + 12} ${606 + flare - 4},${hem - 4}" fill="none" stroke="#ffffff" stroke-width="4" stroke-dasharray="7 5"/>` +
        `<rect x="336" y="846" width="272" height="14" rx="7" fill="#26222b"/>` +
        `<path d="M396,850 L386,776 M548,850 L558,776" stroke="#26222b" stroke-width="13" stroke-linecap="round"/><path d="M396,850 L386,776 M548,850 L558,776" stroke="#4a4552" stroke-width="5" stroke-linecap="round"/>` +
        heart(396, 840, .55, '#ff9ec4', 'stroke="#e25d8f" stroke-width="1.5"') + heart(548, 840, .55, '#ff9ec4', 'stroke="#e25d8f" stroke-width="1.5"') +
        bigBow(472, 800, '#2e2a33', .78) + `<circle cx="472" cy="800" r="4" fill="#ff9ec4"/>` +
        [840, 866].map(y => `<circle cx="472" cy="${y - 20}" r="4.5" fill="#fff" stroke="#c9c0cc" stroke-width="2"/>`).join('');
      return { fit, over };
    })(),

    /* Y2K 千禧辣妹：短款粉色宝宝 T（蝴蝶亮钻印花）+ 低腰浅蓝牛仔短裙 + 白色爱心扣腰带 + 银色水钻链 */
    s_y2k: (() => {
      const den = pat('denim', '#aecdf2', '#ffffff', 'y2d');
      const fit = `<rect x="0" y="750" width="950" height="102" fill="#ffcade"/>` + pat('heart', '#ffcade', '#ffe6ef', 'y2h').defs + `<rect x="0" y="750" width="950" height="102" fill="url(#ID_y2h)"/><rect x="0" y="842" width="950" height="10" fill="#ff9ec4"/>` + cuff('#ff9ec4', 10) + cuff('#ffffff', 3);
      const over = `<path d="${NECK}" fill="none" stroke="#ffffff" stroke-width="12" stroke-linecap="round"/><path d="${NECK}" fill="none" stroke="#ff9ec4" stroke-width="4" stroke-linecap="round" transform="translate(0,5)"/>` +
        butterflyPrint(472, 826, .9, '#c9b8ff', '#a9d8ff') + `<text x="472" y="848" text-anchor="middle" font-family="Arial, sans-serif" font-weight="700" font-style="italic" font-size="13" fill="#ff6f9a" letter-spacing="1">angel baby</text>` +
        chainLine(406, 782, 538, 782, 20, '#cfd3df') + butterflyPrint(472, 806, .32, '#ffffff', '#ffd6e6') +
        den.defs + `<path d="M340,872 L604,872 L632,938 Q472,950 312,938 Z" fill="${den.fill}" stroke="#7fa6d8" stroke-width="3" stroke-linejoin="round"/>` +
        `<path d="M316,930 Q472,942 628,930" fill="none" stroke="#ffffff" stroke-width="3" stroke-dasharray="5 4"/>` +
        `<path d="M392,890 Q404,910 392,926 M552,890 Q540,910 552,926" fill="none" stroke="#7fa6d8" stroke-width="2.5" stroke-dasharray="4 3"/>` +
        `<rect x="336" y="864" width="272" height="14" rx="7" fill="#ffffff" stroke="#e6dce6" stroke-width="2"/>` + heart(472, 862, .95, '#ff8fb3', 'stroke="#e25d8f" stroke-width="2"') +
        chainLine(348, 886, 596, 886, 22, '#d8dbe6') + [[400, 902], [472, 908], [544, 902]].map(q => star5(q[0], q[1], 5, '#ffffff')).join('');
      return { fit, over };
    })(),

    /* 法式小香风：粉色毛呢短外套（流苏边 + 黑色滚边 + 珍珠扣）+ 白色蕾丝内搭 + 同色毛呢 A 字裙 + 珍珠腰链 */
    s_french: (() => {
      const tw = tweedPat('frt', '#f8d6e0', '#e88aa8', '#b7a3d9');
      const fit = tw.replace('ID_frt', 'ID_frt') + `<rect x="0" y="750" width="950" height="128" fill="url(#ID_frt)"/>` +
        `<path d="M436,776 L472,836 L508,776 Z" fill="#ffffff"/>` + fringe(330, 616, 872, '#f2b6c9', 9) + cuff('#3e2f38', 7) + cuff('#f8d6e0', 4);
      const over = `<path d="M342,772 Q472,790 602,772" fill="none" stroke="#3e2f38" stroke-width="6" stroke-linecap="round"/>` +
        `<path d="M436,776 L466,826 M508,776 L478,826" stroke="#3e2f38" stroke-width="5" stroke-linecap="round"/>` +
        Array.from({ length: 7 }, (_, i) => `<circle cx="${448 + i * 8}" cy="${782 + Math.sin(i / 6 * Math.PI) * 10}" r="3.2" fill="#fff" stroke="#eadfe6" stroke-width="1"/>`).join('') +
        `<path d="M466,826 L466,876 M478,826 L478,876" stroke="#3e2f38" stroke-width="5"/>` +
        pearls([[454, 842], [490, 842], [454, 864], [490, 864]], 5.5) +
        [[380, 846], [532, 846]].map(q => `<rect x="${q[0]}" y="${q[1]}" width="34" height="16" rx="3" fill="url(#ID_frs)" stroke="#3e2f38" stroke-width="3.5"/>` + pearls([[q[0] + 17, q[1] + 8]], 3.6)).join('') +
        tw.replace('ID_frt', 'ID_frs') + `<path d="M342,882 L602,882 L636,940 Q472,952 308,940 Z" fill="url(#ID_frs)" stroke="#3e2f38" stroke-width="4" stroke-linejoin="round"/>` +
        fringe(316, 630, 940, '#f2b6c9', 9) + `<path d="M342,884 L602,884" stroke="#3e2f38" stroke-width="5"/>` +
        pearls(arc(352, 592, 892, 16, 15), 4.2) + bigBow(472, 790, '#fff7fa', .36);
      return { fit, over };
    })(),

    /* 街头潮酷：奶白宽松连帽卫衣（香芋内衬 + 抽绳 + 袋鼠兜 + 小熊刺绣）+ 雾蓝工装阔腿裤 + 银色腰链 */
    s_street: (() => {
      const fit = `<rect x="0" y="880" width="950" height="130" fill="#c9d5e8"/><line x1="472" y1="896" x2="472" y2="1010" stroke="#a6b5cf" stroke-width="4"/>` +
        `<rect x="0" y="750" width="950" height="136" fill="#f5f0e8"/><rect x="0" y="870" width="950" height="16" fill="#e4dccf"/>` + Array.from({ length: 24 }, (_, i) => `<line x1="${336 + i * 12}" y1="872" x2="${336 + i * 12}" y2="884" stroke="#d3c9ba" stroke-width="2"/>`).join('') +
        cuff('#c9b8f0', 12);
      const over = `<path d="M334,770 Q472,812 610,770" fill="none" stroke="#ebe3d6" stroke-width="30" stroke-linecap="round"/><path d="M346,776 Q472,812 598,776" fill="none" stroke="#c9b8f0" stroke-width="10" stroke-linecap="round"/>` +
        `<path d="M446,798 Q440,812 446,826 M498,798 Q504,812 498,826" fill="none" stroke="#b9a6ea" stroke-width="5" stroke-linecap="round"/><rect x="441" y="824" width="9" height="12" rx="3" fill="#cfd3df"/><rect x="494" y="824" width="9" height="12" rx="3" fill="#cfd3df"/>` +
        `<path d="M410,838 L534,838 L550,866 L394,866 Z" fill="#efe8dc" stroke="#dcd2c3" stroke-width="3" stroke-linejoin="round"/>` +
        emblem('bear', 472, 852, '#c99b76').replace('translate(472,852)', 'translate(472,852) scale(.55)') +
        `<text x="552" y="822" text-anchor="middle" font-family="Arial Black, Arial, sans-serif" font-weight="900" font-size="15" fill="#9b86d9" letter-spacing="1">NIE</text>` +
        [[378, 898], [540, 898]].map(q => `<rect x="${q[0]}" y="${q[1]}" width="26" height="24" rx="4" fill="#bccbe2" stroke="#93a6c6" stroke-width="2.5"/><path d="M${q[0]},${q[1] + 8} h26" stroke="#93a6c6" stroke-width="2.5"/><circle cx="${q[0] + 13}" cy="${q[1] + 8}" r="3" fill="#e9c45a"/>`).join('') +
        chainLine(362, 892, 440, 914, 12, '#cfd3df');
      return { fit, over };
    })(),

    /* 豹纹摩登：奶咖豹纹大衣 + 毛绒奶白领与袖口 + 巧克力丝绒腰带 + 丝绒裙摆点缀珍珠 */
    s_leopard: (() => {
      const lp = pat('leopard', '#f2d3a6', '#7a5238', 'lpd');
      const fit = lp.defs + `<rect x="0" y="750" width="950" height="186" fill="${lp.fill}"/><line x1="472" y1="812" x2="472" y2="936" stroke="#8a6448" stroke-width="3"/>` +
        `<rect x="0" y="926" width="950" height="30" fill="#5a3b2e"/>` + cuff('#fff8ef', 20) + cuff('#ecdcc6', 3);
      const fur = Array.from({ length: 13 }, (_, i) => { const u = i / 12, x = 338 + u * 268, y = 774 + Math.sin(u * Math.PI) * 26; return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${15 + (i % 3)}" fill="#fff8ef" stroke="#ecdcc6" stroke-width="2"/>`; }).join('');
      const over = fur + Array.from({ length: 6 }, (_, i) => `<circle cx="${450 + i * 9}" cy="${812 + (i % 2) * 6}" r="11" fill="#fff8ef"/>`).join('') +
        `<rect x="336" y="866" width="272" height="16" rx="6" fill="#5a3b2e"/><rect x="456" y="862" width="32" height="24" rx="5" fill="none" stroke="#e9c45a" stroke-width="4"/>` +
        [[486, 840], [486, 904]].map(q => `<circle cx="${q[0]}" cy="${q[1]}" r="6" fill="#e9c45a" stroke="#c49a35" stroke-width="2"/>`).join('') +
        pearls(arc(326, 618, 950, 10, 14), 4.4) + bigBow(472, 838, '#5a3b2e', .32);
      return { fit, over };
    })(),

    /* 机车甜心：短款黑色机车夹克（斜拉链 + 银色铆钉翻领 + 腰带）+ 粉色蕾丝吊带 + 双层荷叶边蛋糕裙 */
    s_biker: (() => {
      const fit = `<rect x="0" y="750" width="950" height="130" fill="#ffd1e1"/>` + pat('dot', '#ffd1e1', '#ffffff', 'bkd').defs + `<rect x="0" y="750" width="950" height="130" fill="url(#ID_bkd)"/>` +
        `<path d="M0,750 L440,750 L430,856 L0,856 Z" fill="#2e2a33"/><path d="M950,750 L506,750 L516,856 L950,856 Z" fill="#2e2a33"/>` +
        `<rect x="0" y="840" width="430" height="16" fill="#1e1b22"/><rect x="516" y="840" width="434" height="16" fill="#1e1b22"/>` + cuff('#1e1b22', 12) + cuff('#c0c4d6', 3);
      const over = Array.from({ length: 8 }, (_, i) => `<path d="M${440 + i * 9},${786 + (i % 2) * 3} q4.5,7 9,0" fill="none" stroke="#ff9ec4" stroke-width="3"/>`).join('') +
        `<path d="M352,772 L430,778 L452,842 L424,826 L398,836 Z" fill="#3a3540" stroke="#1e1b22" stroke-width="3" stroke-linejoin="round"/><path d="M592,772 L514,778 L494,842 L522,826 L546,836 Z" fill="#3a3540" stroke="#1e1b22" stroke-width="3" stroke-linejoin="round"/>` +
        [[372, 790], [394, 806], [572, 790], [550, 806], [420, 818], [526, 818]].map(q => `<circle cx="${q[0]}" cy="${q[1]}" r="3.6" fill="#e3e6ee" stroke="#9aa0b4" stroke-width="1"/>`).join('') +
        `<line x1="408" y1="842" x2="388" y2="796" stroke="#c0c4d6" stroke-width="4" stroke-dasharray="4 3"/><rect x="384" y="800" width="10" height="16" rx="3" fill="#c0c4d6" transform="rotate(-22 389 808)"/>` +
        `<rect x="350" y="846" width="26" height="14" rx="3" fill="none" stroke="#c0c4d6" stroke-width="3.5"/>` +
        heart(472, 806, .6, '#ff6f9a') +
        scallop(866, 948, 338, 606, 300, 644, 9, '#ffc4d8', '#f08fb0') + scallop(866, 916, 342, 602, 318, 626, 8, '#ffe0ea', '#f08fb0') +
        `<rect x="336" y="860" width="272" height="12" rx="6" fill="#ffffff" stroke="#f3c6d6" stroke-width="2"/>` +
        Array.from({ length: 14 }, (_, i) => `<circle cx="${306 + i * 26}" cy="${948 + Math.sin(i / 13 * Math.PI) * 8}" r="5" fill="#fff" stroke="#f7b2cb" stroke-width="1.5"/>`).join('') +
        chainLine(354, 878, 590, 878, 16, '#c0c4d6');
      return { fit, over };
    })()
  };
  Object.keys(REDESIGN).forEach(id => { const o = OUTFITS.find(x => x.id === id); if (o) Object.assign(o, REDESIGN[id]); });

  /* ===== v10：包包单独一类（12 款） ===== */
  const strap = (col, w = 6) => `<path d="M352,782 L556,872" stroke="${col}" stroke-width="${w}" stroke-linecap="round"/>`;
  const BAGS = [
    ['bag_berry', '草莓小挎包', () => strap('#5cc27e') + strawberry(566, 876, 1.45)],
    ['bag_pearl', '珍珠链条小方包', () => pearls(Array.from({ length: 16 }, (_, i) => [352 + i * 12.5, 782 + i * 5.6]), 4.4) + `<rect x="532" y="862" width="72" height="54" rx="10" fill="#ffd6e6" stroke="#f08fb0" stroke-width="3"/><path d="M532,880 L604,880 M550,862 L586,916 M586,862 L550,916" stroke="#f3a9c2" stroke-width="2" opacity=".7"/><path d="M532,862 Q568,900 604,862" fill="#ffc4d8" stroke="#f08fb0" stroke-width="3"/>` + pearls([[568, 886]], 6)],
    ['bag_cloud', '云朵斜挎包', () => strap('#a9d4fa') + `<g transform="translate(570,890) scale(1.7)">${`<path d="M-22,8 a10,10 0 0 1 4,-18 a13,13 0 0 1 24,-4 a10,10 0 0 1 16,10 a8,8 0 0 1 -2,12 Z" fill="#fff" stroke="#a9d4fa" stroke-width="2"/>`}<circle cx="-6" cy="0" r="1.6" fill="#5b6f8c"/><circle cx="6" cy="0" r="1.6" fill="#5b6f8c"/><ellipse cx="-11" cy="4" rx="3" ry="1.8" fill="#ffc4d8"/><ellipse cx="11" cy="4" rx="3" ry="1.8" fill="#ffc4d8"/></g>`],
    ['bag_kitty', '小猫咪包', () => strap('#cdb8ff') + emblem('cat', 568, 888, '#b9a6ea').replace('translate(568,888)', 'translate(568,888) scale(1.6)')],
    ['bag_bunny', '毛绒兔兔包', () => strap('#ffb3cb') + emblem('bunny', 568, 896, '#ffb3cb').replace('translate(568,896)', 'translate(568,896) scale(1.5)')],
    ['bag_shell', '珍珠贝壳包', () => strap('#ffd6e6') + `<g transform="translate(568,890)"><path d="M-34,14 Q-38,-26 0,-30 Q38,-26 34,14 Q0,24 -34,14Z" fill="#fff0f6" stroke="#f3b3c9" stroke-width="3"/>${[-24, -12, 0, 12, 24].map(x => `<path d="M0,14 L${x},-26" stroke="#f3b3c9" stroke-width="2.4"/>`).join('')}</g>` + pearls([[568, 906]], 6.5)],
    ['bag_quilt', '黑色菱格链条包', () => chainLine(352, 782, 540, 868, 6, '#e9c45a') + `<defs><clipPath id="ID_qc"><rect x="530" y="858" width="80" height="58" rx="8"/></clipPath></defs><rect x="530" y="858" width="80" height="58" rx="8" fill="#2e2a33"/><g clip-path="url(#ID_qc)" stroke="#4a4552" stroke-width="2.4">${Array.from({ length: 8 }, (_, i) => `<line x1="${510 + i * 16}" y1="858" x2="${550 + i * 16}" y2="916"/><line x1="${550 + i * 16}" y1="858" x2="${510 + i * 16}" y2="916"/>`).join('')}</g><path d="M530,858 Q570,890 610,858" fill="#3a3540" stroke="#1e1b22" stroke-width="2.5"/>` + heart(570, 874, .6, '#e9c45a')],
    ['bag_basket', '小雏菊草编篮', () => `<path d="M612,896 Q640,850 668,896" fill="none" stroke="#d9b37a" stroke-width="6"/><path d="M604,896 L676,896 L668,940 Q640,948 612,940 Z" fill="#f0d39b" stroke="#c99b5a" stroke-width="3"/>${[908, 922].map(y => `<path d="M608,${y} L672,${y}" stroke="#d9b37a" stroke-width="2.5" stroke-dasharray="6 4"/>`).join('')}` + blossom(622, 894, 11, '#fff') + blossom(648, 888, 12, '#ffffff') + blossom(664, 898, 9, '#ffd6e6')],
    ['bag_lemon', '柠檬小挎包', () => strap('#62c98a') + emblem('lemon', 568, 890, '').replace('translate(568,890)', 'translate(568,890) scale(1.9)')],
    ['bag_star', '星星亮片包', () => strap('#c9b8ff') + star5(568, 888, 34, '#fff1a8') + star5(568, 888, 22, '#ffe58a') + [[556, 880], [580, 884], [568, 898]].map(q => `<circle cx="${q[0]}" cy="${q[1]}" r="2.4" fill="#fff"/>`).join('')],
    ['bag_bear', '小熊斜挎包', null],
    ['bag_heart', '爱心小包', null]
  ];
  BAGS.forEach(b => { if (b[2]) ACCESSORIES.push({ id: b[0], name: b[1], slot: 'bag', group: 'bag', svg: b[2] }); });
  { const order = BAGS.map(b => b[0]); const rest = ACCESSORIES.filter(a => a.slot !== 'bag'); const bags = order.map(id => ACCESSORIES.find(a => a.id === id)).filter(Boolean); ACCESSORIES.length = 0; rest.concat(bags).forEach(a => ACCESSORIES.push(a)); }

  const BACKGROUNDS = [
    {
      id: 'dream', name: '粉色梦境', tag: '甜美', svg: () => `<defs><linearGradient id="ID_g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffcfe4"/><stop offset=".55" stop-color="#ffeef7"/><stop offset="1" stop-color="#e9dcff"/></linearGradient></defs>
      <rect width="950" height="1100" fill="url(#ID_g)"/>
      <g fill="#fff" opacity=".45"><circle cx="120" cy="160" r="70"/><circle cx="840" cy="260" r="95"/><circle cx="90" cy="820" r="60"/><circle cx="860" cy="900" r="50"/><circle cx="760" cy="90" r="30"/></g>
      ${heart(150, 420, 2.4, '#ffb3cf', 'opacity=".55"')}${heart(820, 560, 3, '#ffb3cf', 'opacity=".5"')}${heart(760, 980, 2, '#d9c4ff', 'opacity=".6"')}
      ${star5(250, 90, 16, '#fff')}${star5(700, 180, 12, '#fff')}${star5(60, 600, 10, '#fff')}`
    },
    {
      id: 'night', name: '星空之夜', tag: '梦幻', svg: () => `<defs><linearGradient id="ID_g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3b2c7e"/><stop offset=".7" stop-color="#8c6fd8"/><stop offset="1" stop-color="#e7b8e8"/></linearGradient></defs>
      <rect width="950" height="1100" fill="url(#ID_g)"/>
      <circle cx="800" cy="150" r="70" fill="#fff6c8"/><circle cx="830" cy="130" r="62" fill="#4a3890"/>
      ${[[90, 120, 14], [250, 60, 9], [400, 140, 7], [620, 70, 11], [140, 400, 8], [860, 420, 10], [60, 700, 9], [900, 700, 7], [700, 300, 6], [180, 250, 5]].map(s => star5(s[0], s[1], s[2], '#fff6c8')).join('')}
      <g fill="#fff" opacity=".8"><circle cx="330" cy="300" r="3"/><circle cx="560" cy="210" r="2.5"/><circle cx="760" cy="560" r="3"/><circle cx="220" cy="560" r="2.5"/><circle cx="480" cy="40" r="2"/></g>`
    },
    {
      id: 'cloud', name: '云朵晴天', tag: '自然', svg: () => `<defs><linearGradient id="ID_g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b9e2ff"/><stop offset="1" stop-color="#f4fbff"/></linearGradient></defs>
      <rect width="950" height="1100" fill="url(#ID_g)"/>
      <g fill="#fff"><g transform="translate(150,180)"><circle r="50"/><circle cx="55" cy="-20" r="60"/><circle cx="115" cy="5" r="45"/><rect x="-10" y="0" width="140" height="48" rx="24"/></g>
      <g transform="translate(700,330) scale(.8)"><circle r="50"/><circle cx="55" cy="-20" r="60"/><circle cx="115" cy="5" r="45"/><rect x="-10" y="0" width="140" height="48" rx="24"/></g>
      <g transform="translate(80,780) scale(.6)"><circle r="50"/><circle cx="55" cy="-20" r="60"/><circle cx="115" cy="5" r="45"/><rect x="-10" y="0" width="140" height="48" rx="24"/></g></g>
      <path d="M560,140 a150,150 0 0 1 300,0" fill="none" stroke="#ffb3cf" stroke-width="14" opacity=".6"/><path d="M580,140 a130,130 0 0 1 260,0" fill="none" stroke="#ffe58a" stroke-width="14" opacity=".6"/><path d="M600,140 a110,110 0 0 1 220,0" fill="none" stroke="#a6e8d6" stroke-width="14" opacity=".6"/>`
    },
    {
      id: 'gingham', name: '草莓格纹', tag: '甜美', svg: () => `<defs><pattern id="ID_k" width="80" height="80" patternUnits="userSpaceOnUse"><rect width="80" height="80" fill="#fff3f8"/><rect width="40" height="80" fill="#ffc9dc" opacity=".55"/><rect width="80" height="40" fill="#ffc9dc" opacity=".55"/></pattern></defs>
      <rect width="950" height="1100" fill="url(#ID_k)"/>
      ${strawberry(110, 140, 2.6, -15)}${strawberry(840, 240, 2.2, 18)}${strawberry(90, 880, 2, 10)}${strawberry(860, 860, 2.6, -12)}`
    },
    {
      id: 'sakura', name: '樱花飘落', tag: '自然', svg: () => `<defs><linearGradient id="ID_g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffe2ee"/><stop offset="1" stop-color="#fff7fb"/></linearGradient></defs>
      <rect width="950" height="1100" fill="url(#ID_g)"/>
      <path d="M0,120 C120,90 200,160 300,110" fill="none" stroke="#b98a7a" stroke-width="10" stroke-linecap="round"/>
      ${[[60, 100], [140, 90], [230, 140], [300, 105], [190, 120]].map(p => blossom(p[0], p[1], 34, '#ffc1d6', '#ff8fb3')).join('')}
      ${[[700, 200], [820, 420], [120, 520], [880, 700], [60, 950], [760, 1000], [600, 90], [400, 60]].map((p, i) => `<ellipse cx="${p[0]}" cy="${p[1]}" rx="14" ry="8" fill="#ffb6cf" opacity=".8" transform="rotate(${i * 37} ${p[0]} ${p[1]})"/>`).join('')}`
    }
    ,{
      id: 'snow', name: '圣诞雪夜', tag: '节日', svg: () => `<defs><linearGradient id="ID_g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2c3d7a"/><stop offset="1" stop-color="#8fa9e0"/></linearGradient></defs>
      <rect width="950" height="1100" fill="url(#ID_g)"/>
      <g transform="translate(120,700)"><path d="M0,-260 L-80,-120 L-40,-120 L-110,0 L-60,0 L-130,120 L130,120 L60,0 L110,0 L40,-120 L80,-120 Z" fill="#3fae6a" stroke="#2e8b52" stroke-width="5" stroke-linejoin="round"/><rect x="-18" y="120" width="36" height="50" fill="#9a6a4a"/>
      ${star5(0, -268, 28, '#ffd65a')}<g><circle cx="-40" cy="-60" r="9" fill="#ff5c7f"/><circle cx="30" cy="-20" r="9" fill="#ffd65a"/><circle cx="-60" cy="60" r="9" fill="#7fc8ff"/><circle cx="50" cy="80" r="9" fill="#ff5c7f"/><circle cx="0" cy="-150" r="8" fill="#7fc8ff"/></g></g>
      <ellipse cx="475" cy="1120" rx="700" ry="140" fill="#fff"/><ellipse cx="200" cy="1080" rx="260" ry="70" fill="#f3f7ff"/>
      <g fill="#fff">${[[60, 80], [200, 160], [350, 60], [520, 120], [690, 70], [860, 150], [780, 300], [300, 300], [880, 480], [40, 430], [620, 250], [450, 220], [820, 640], [240, 520]].map((p, i) => `<circle cx="${p[0]}" cy="${p[1]}" r="${4 + (i % 4) * 2}" opacity="${0.6 + (i % 3) * 0.15}"/>`).join('')}</g>
      ${star5(780, 120, 10, '#fff6c8')}`
    },
    {
      id: 'sea', name: '夏日海边', tag: '自然', svg: () => `<defs><linearGradient id="ID_g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b6ecff"/><stop offset="1" stop-color="#e8f9ff"/></linearGradient></defs>
      <rect width="950" height="1100" fill="url(#ID_g)"/>
      <circle cx="790" cy="150" r="70" fill="#ffe58a"/><circle cx="790" cy="150" r="100" fill="#ffe58a" opacity=".25"/>
      <path d="M0,640 Q120,610 240,640 T480,640 T720,640 T960,640 L960,900 L0,900Z" fill="#6fd0ee"/>
      <path d="M0,700 Q120,675 240,700 T480,700 T720,700 T960,700" fill="none" stroke="#fff" stroke-width="8" opacity=".7"/>
      <path d="M0,880 Q240,830 480,860 T960,850 L960,1100 L0,1100Z" fill="#ffe7b8"/>
      <g transform="translate(140,980)"><path d="M0,0 C-30,-40 30,-40 0,0Z" fill="#ffb3c8"/><path d="M-30,-4 Q0,-60 30,-4 Z" fill="#ffc6d6" stroke="#f08fb0" stroke-width="3"/></g>
      ${star5(820, 1000, 24, '#ffa36e')}`
    },
    {
      id: 'candy', name: '糖果乐园', tag: '甜美', svg: () => `<rect width="950" height="1100" fill="#ffe3f1"/>
      ${[[120, 200, '#ff8fb3'], [830, 330, '#b28bff'], [90, 820, '#7fd4bd'], [850, 900, '#ffbe4d']].map(c => `<g transform="translate(${c[0]},${c[1]})"><rect x="-5" y="40" width="10" height="150" rx="5" fill="#fff" stroke="#f2c6d6" stroke-width="2"/><circle r="62" fill="${c[2]}"/><path d="M0,0 m-40,0 a40,40 0 1,0 80,0 a30,30 0 1,0 -60,0 a20,20 0 1,0 40,0" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round"/></g>`).join('')}
      ${[[300, 90], [650, 120], [760, 620], [200, 560]].map((p, i) => `<g transform="translate(${p[0]},${p[1]}) rotate(${i * 30})"><path d="M-46,-18 L-30,0 L-46,18 Z M46,-18 L30,0 L46,18 Z" fill="#ffd0e2"/><ellipse rx="32" ry="22" fill="${['#ffd36e', '#9fdcff', '#ffb3c8', '#c9b6ff'][i]}"/></g>`).join('')}`
    },
    {
      id: 'rainbow', name: '彩虹梦', tag: '梦幻', svg: () => `<rect width="950" height="1100" fill="#fff5fa"/>
      ${['#ffc3d6', '#ffe0b8', '#fff3b0', '#d3f5d8', '#cdeaff', '#e3d6ff'].map((c, i) => `<circle cx="475" cy="1150" r="${860 - i * 90}" fill="${c}"/>`).join('')}
      <circle cx="475" cy="1150" r="320" fill="#fff5fa"/>
      <g fill="#fff"><g transform="translate(130,900)"><circle r="50"/><circle cx="55" cy="-20" r="60"/><circle cx="115" cy="5" r="45"/></g><g transform="translate(700,900)"><circle r="50"/><circle cx="55" cy="-20" r="60"/><circle cx="115" cy="5" r="45"/></g></g>`
    },
    { id: 'plainPink', name: '纯色·奶粉', tag: '纯色', svg: () => `<rect width="950" height="1100" fill="#ffe1ee"/>` },
    { id: 'plainWhite', name: '纯色·奶白', tag: '纯色', svg: () => `<rect width="950" height="1100" fill="#fffaf6"/>` },
    { id: 'plainMint', name: '纯色·薄荷', tag: '纯色', svg: () => `<rect width="950" height="1100" fill="#dff6ee"/>` },
    { id: 'plainLav', name: '纯色·香芋', tag: '纯色', svg: () => `<rect width="950" height="1100" fill="#ece4ff"/>` }
  ];
  const SHADOW = `<ellipse cx="472" cy="1068" rx="215" ry="22" fill="rgba(210,90,150,.18)"/>`;

  /* ---------------- 状态 ---------------- */
  const DEFAULT = { outfit: 'none', top: 'none', bottom: 'none', hairStyle: 'bun', hairColor: 'brown', head: 'none', acc: ['star', 'orange'], bg: 'dream' };
  let state = clone(DEFAULT);
  function clone(o) { return JSON.parse(JSON.stringify(o)); }

  /* 图层顺序（底 → 顶） */
  const SLOTS = ['bg', 'hairBack', 'wings', 'bunL', 'bunR', 'headBack', 'oears', 'oback', 'body', 'badge', 'bfit', 'bover', 'tfit', 'tover', 'bfront', 'fit', 'over', 'paws', 'neck', 'bag', 'hair', 'face', 'hairTop', 'faceAcc', 'ears', 'clips', 'headFront'];

  function img(name) { return { t: 'img', src: A[name] }; }
  function vec(inner, mask) { return inner ? { t: 'svg', svg: inner, mask: !!mask } : null; }
  const has = (s, id) => s.acc.indexOf(id) >= 0;

  const genAcc = (slot, s) => ACCESSORIES.filter(a => a.svg && a.slot === slot && has(s, a.id)).map(a => vec(T(a.svg())));
  function slotLayers(slot, s) {
    const col = s.hairColor, hx = hairHex(col);
    const outfit = OUTFITS.find(o => o.id === s.outfit);
    const head = HEADWEAR.find(h => h.id === s.head);
    switch (slot) {
      case 'bg': return [vec(BACKGROUNDS.find(b => b.id === s.bg).svg() + SHADOW)];
      case 'wings': return has(s, 'wings') ? [vec(T(accSVG('wings')))] : [];
      case 'hairTop': { const sv = hairTopSVG(s.hairStyle, hx); return sv ? [vec(T(sv))] : []; }
      case 'hairBack': if (s.hairStyle !== 'long') { const sv = hairBackSVG(s.hairStyle, shade(hx, -.16)); return sv ? [vec(T(sv))] : []; }
        return s.hairStyle === 'long' ? [vec(T(`<path d="M64,400 C38,620 58,820 98,918 Q128,980 192,952 Q236,990 284,946 L302,880 L640,880 L660,946 Q708,990 752,952 Q816,980 846,918 C886,820 906,620 880,400 Z" fill="${shade(hx, -.16)}" stroke="rgba(40,20,20,.28)" stroke-width="5"/>
          <path d="M120,560 C108,700 126,820 156,900 M822,560 C834,700 816,820 788,900" fill="none" stroke="rgba(255,255,255,.2)" stroke-width="12" stroke-linecap="round"/>
          <path d="M200,700 C196,800 210,880 232,930 M742,700 C746,800 732,880 712,930" fill="none" stroke="rgba(0,0,0,.12)" stroke-width="5" stroke-linecap="round"/>`))] : [];
      case 'bunL': return (s.hairStyle === 'bun' || s.hairStyle === 'double' || s.hairStyle === 'ahogebun') ? [Object.assign(img('bunL_' + col), { fx: 'brightness(.86)' })] : [];
      case 'bunR': return s.hairStyle === 'double' ? [Object.assign(img('bunR_' + col), { fx: 'brightness(.86)' })] : [];
      case 'headBack': return head && head.layer === 'back' ? [vec(T(headSVG(head.id, hx)))] : [];
      case 'body': return [img('body')];
      case 'oback': return outfit.back ? [vec(T(outfit.back))] : [];
      case 'bfit': { const b = BOTTOMS.find(x => x.id === s.bottom); return b && b.fit ? [vec(T(b.fit), true)] : []; }
      case 'bover': { const b = BOTTOMS.find(x => x.id === s.bottom); return b && b.over ? [vec(T(b.over))] : []; }
      case 'bfront': { const b = BOTTOMS.find(x => x.id === s.bottom); return b && b.front ? [vec(T(b.front))] : []; }
      case 'tfit': { const x = TOPS.find(y => y.id === s.top); return x && x.fit ? [vec(T(x.fit), true)] : []; }
      case 'tover': { const x = TOPS.find(y => y.id === s.top); return x && x.over ? [vec(T(x.over))] : []; }
      case 'paws': return (outfit.fit || (s.top && s.top !== 'none')) ? [img('paws')] : [];
      case 'fit': return outfit.fit ? [vec(T(outfit.fit), true)] : [];
      case 'over': return outfit.over ? [vec(T(outfit.over))] : [];
      case 'neck': return (has(s, 'pearl') ? [vec(T(accSVG('pearl')))] : []).concat(genAcc('neck', s));
      case 'bag': return genAcc('bag', s);
      case 'ears': return genAcc('ears', s);
      case 'oears': return outfit.ears && !(head && head.layer === 'back') ? [vec(T(outfit.ears))] : [];
      case 'badge': return has(s, 'orange') ? [img('badge_orange')] : [];
      case 'hair': return [Object.assign(img('hair_' + col), { fx: 'drop-shadow(0px 5px 5px rgba(60,25,35,.32))' })];
      case 'face': return [img('face_top')];
      case 'faceAcc': return ['glasses', 'hearts'].filter(i => has(s, i)).map(i => vec(T(accSVG(i)))).concat(genAcc('faceAcc', s));
      case 'clips': return [has(s, 'star') ? img('acc_star') : null, has(s, 'berry') ? vec(T(accSVG('berry'))) : null].filter(Boolean).concat(genAcc('clips', s));
      case 'headFront': return head && head.layer === 'front' ? [vec(T(headSVG(head.id, hx)))] : [];
    }
    return [];
  }
  function slotKey(slot, s) {
    return JSON.stringify(slotLayers(slot, s).map(l => l.t === 'img' ? l.src.length + l.src.slice(-40) + (l.fx || '') : l.svg));
  }

  /* ---------------- DOM 渲染 ---------------- */
  function layerEl(l) {
    if (l.t === 'img') { const i = new Image(); i.src = l.src; i.draggable = false; i.alt = ''; if (l.fx) i.style.filter = l.fx; return i; }
    const d = document.createElement('div');
    d.style.position = 'absolute'; d.style.inset = '0';
    d.innerHTML = svgWrap(uniq(l.svg));
    if (l.mask) {
      d.className = 'masked';
      d.style.webkitMaskImage = d.style.maskImage = `url(${A.torso_mask})`;
    }
    return d;
  }
  function buildPiece(layers) {
    const p = document.createElement('div'); p.className = 'piece';
    layers.forEach(l => p.appendChild(layerEl(l)));
    return p;
  }

  const dollEl = $('#doll');
  const floatEl = document.createElement('div'); floatEl.className = 'float';
  const slotEls = {}, slotKeys = {};
  const bgSlot = document.createElement('div'); bgSlot.className = 'slot bg';
  dollEl.appendChild(bgSlot); dollEl.appendChild(floatEl);
  SLOTS.forEach(sl => {
    const d = sl === 'bg' ? bgSlot : document.createElement('div');
    if (sl !== 'bg') { d.className = 'slot'; floatEl.appendChild(d); }
    slotEls[sl] = d;
  });

  function render(animate) {
    let changed = false;
    SLOTS.forEach(sl => {
      const k = slotKey(sl, state);
      if (slotKeys[sl] === k) return;
      slotKeys[sl] = k; changed = true;
      const box = slotEls[sl];
      Array.from(box.children).forEach(old => {
        if (animate) { old.classList.remove('in'); old.classList.add('out'); setTimeout(() => old.remove(), 300); }
        else old.remove();
      });
      const layers = slotLayers(sl, state);
      if (layers.length) {
        const p = buildPiece(layers);
        if (animate) p.classList.add('in');
        box.appendChild(p);
      }
    });
    if (animate && changed) {
      dollEl.classList.remove('bounce'); void dollEl.offsetWidth; dollEl.classList.add('bounce');
    }
    refreshCards();
  }

  /* 迷你预览（卡片缩略图 / 开始页） */
  function mini(s, slots, crop, boxPx) {
    const wrap = document.createElement('div');
    wrap.className = 'mini';
    const sc = boxPx / crop.w;
    wrap._crop = crop;
    wrap.style.transform = `translate(${-crop.x * sc}px,${-crop.y * sc}px) scale(${sc})`;
    slots.forEach(sl => slotLayers(sl, s).forEach(l => wrap.appendChild(layerEl(l))));
    return wrap;
  }
  const DOLL_SLOTS = SLOTS.filter(s => s !== 'bg');

  /* ---------------- 衣橱 ---------------- */
  const TABS = [
    { id: 'outfit', name: '👗 套装', tip: '65 套整套衣服，点击或拖到娃娃身上即可换装' },
    { id: 'top', name: '👚 上衣', tip: '48 款上衣，可以和下装自由搭配' },
    { id: 'bottom', name: '👖 下装', tip: '44 款裙子和裤子，和上衣自由搭配' },
    { id: 'hairStyle', name: '💇 发型', tip: '17 款发型，换个发型心情也变甜' },
    { id: 'hairColor', name: '🎨 发色', tip: '七种梦幻发色，随心切换' },
    { id: 'head', name: '🎀 头饰', tip: '44 款头饰，一次戴一件，再点一次可以摘下' },
    { id: 'bag', name: '👜 包包', tip: '12 款包包，一次背一个，再点一次取下' },
    { id: 'acc', name: '✨ 饰品', tip: '35 款饰品可以多选（耳饰、项链、眼镜各戴一款），再点一次取下' },
    { id: 'bg', name: '🌈 背景', tip: '按风格筛选，给娃娃换一个拍照背景' }
  ];
  let curTab = 'outfit';
  const BG_FILTERS = ['全部', '甜美', '梦幻', '自然', '节日', '纯色'];
  let bgFilter = '全部';
  function buildFilters() {
    const f = $('#filters'); f.innerHTML = '';
    f.style.display = curTab === 'bg' ? 'flex' : 'none';
    if (curTab !== 'bg') return;
    BG_FILTERS.forEach(n => {
      const b = document.createElement('button'); b.className = 'chip' + (n === bgFilter ? ' active' : '');
      const cnt = n === '全部' ? BACKGROUNDS.length : BACKGROUNDS.filter(x => x.tag === n).length;
      b.textContent = `${n} ${cnt}`;
      b.onclick = () => { sfx.click(); bgFilter = n; buildGrid(); };
      f.appendChild(b);
    });
  }

  function itemsOf(tab) {
    switch (tab) {
      case 'outfit': return OUTFITS.map(o => ({ id: o.id, name: o.name }));
      case 'top': return TOPS.map(o => ({ id: o.id, name: o.name }));
      case 'bottom': return BOTTOMS.map(o => ({ id: o.id, name: o.name }));
      case 'hairStyle': return HAIR_STYLES;
      case 'hairColor': return HAIR_COLORS;
      case 'head': return HEADWEAR.map(h => ({ id: h.id, name: h.name }));
      case 'acc': return ACCESSORIES.filter(a => a.slot !== 'bag');
      case 'bag': return ACCESSORIES.filter(a => a.slot === 'bag');
      case 'bg': return BACKGROUNDS.filter(b => bgFilter === '全部' || b.tag === bgFilter);
    }
  }
  function isOn(tab, id) { return (tab === 'acc' || tab === 'bag') ? has(state, id) : state[tab] === id; }

  function thumbFor(tab, id, px) {
    const t = document.createElement('div'); t.className = 'thumb';
    const base = clone(state);
    let s, crop, slots = DOLL_SLOTS;
    switch (tab) {
      case 'outfit':
        s = Object.assign(base, { outfit: id, acc: base.acc.filter(a => a !== 'wings') });
        crop = { x: 262, y: 826, w: 420, h: 420 }; slots = ['oback', 'body', 'fit', 'over', 'paws']; break;
      case 'top':
        s = Object.assign(base, { outfit: 'none', top: id, bottom: 'none' });
        crop = { x: 262, y: 806, w: 420, h: 420 }; slots = ['body', 'tfit', 'tover', 'paws']; break;
      case 'bottom':
        s = Object.assign(base, { outfit: 'none', top: 'none', bottom: id });
        crop = { x: 262, y: 846, w: 420, h: 420 }; slots = ['body', 'bfit', 'bover', 'bfront']; break;
      case 'hairStyle': s = Object.assign(base, { hairStyle: id, head: 'none' }); crop = { x: -60, y: 40, w: 1070, h: 1070 }; break;
      case 'hairColor': s = Object.assign(base, { hairColor: id }); crop = { x: -60, y: 40, w: 1070, h: 1070 }; break;
      case 'head': s = Object.assign(base, { head: id }); crop = { x: 0, y: 0, w: 950, h: 950 }; break;
      case 'bag': s = Object.assign(base, { acc: [id], head: 'none', outfit: 'none', top: 't_tee_pink', bottom: 'none' }); crop = { x: 440, y: 820, w: 330, h: 330 }; slots = ['body', 'tfit', 'tover', 'paws', 'bag']; break;
      case 'acc': {
        s = Object.assign(base, { acc: [id], head: 'none' });
        const crops = { star: { x: 380, y: 320, w: 420, h: 420 }, berry: { x: 60, y: 330, w: 420, h: 420 }, glasses: { x: 150, y: 470, w: 650, h: 650 }, hearts: { x: 150, y: 470, w: 650, h: 650 }, pearl: { x: 270, y: 760, w: 400, h: 400 }, orange: { x: 340, y: 760, w: 400, h: 400 }, wings: { x: -60, y: 40, w: 1070, h: 1070 } };
        crop = crops[id] || ACC_CROPS[(ACCESSORIES.find(a => a.id === id) || {}).slot] || { x: 0, y: 0, w: 950, h: 950 }; break;
      }
      case 'bg': s = Object.assign(base, { bg: id }); crop = { x: 0, y: 0, w: 950, h: 950 }; slots = ['bg']; break;
    }
    t.appendChild(mini(s, slots, crop, px));
    if (tab === 'hairColor') {
      const sw = document.createElement('div'); sw.className = 'swatch';
      sw.style.cssText = `inset:auto;right:6px;bottom:6px;width:24px;height:24px;background:${hairHex(id)}`;
      t.appendChild(sw);
    }
    return t;
  }

  const grid = $('#grid'), tabsEl = $('#tabs');
  TABS.forEach(tb => {
    const b = document.createElement('button'); b.className = 'tab'; b.textContent = tb.name; b.dataset.tab = tb.id;
    b.onclick = () => { sfx.click(); curTab = tb.id; buildGrid(); };
    tabsEl.appendChild(b);
  });

  function buildGrid() {
    Array.from(tabsEl.children).forEach(b => b.classList.toggle('active', b.dataset.tab === curTab));
    $('#tabTip').textContent = TABS.find(t => t.id === curTab).tip;
    buildFilters();
    grid.innerHTML = '';
    const px = Math.max(90, Math.min(140, (grid.clientWidth || 600) / Math.max(1, Math.floor((grid.clientWidth || 600) / 130)) - 28));
    itemsOf(curTab).forEach(it => {
      const c = document.createElement('div'); c.className = 'card'; c.dataset.tab = curTab; c.dataset.id = it.id;
      c.appendChild(thumbFor(curTab, it.id, px));
      const n = document.createElement('div'); n.className = 'name'; n.textContent = it.name; c.appendChild(n);
      bindDrag(c);
      grid.appendChild(c);
    });
    // 缩略图按卡片真实宽度重新缩放
    requestAnimationFrame(fitThumbs);
    refreshCards();
  }
  function setCrop(m, px) {
    const c = m._crop, sc = px / c.w;
    m.style.transform = `translate(${-c.x * sc}px,${-c.y * sc}px) scale(${sc})`;
  }
  function fitThumbs() {
    grid.querySelectorAll('.thumb').forEach(th => { const m = th.querySelector('.mini'); if (m && th.clientWidth) setCrop(m, th.clientWidth); });
  }
  function refreshCards() {
    grid.querySelectorAll('.card').forEach(c => c.classList.toggle('on', isOn(c.dataset.tab, c.dataset.id)));
  }

  /* 穿戴逻辑 */
  function equip(tab, id, viaDrag, pt) {
    if (tab === 'acc' || tab === 'bag') {
      const i = state.acc.indexOf(id);
      if (i >= 0 && !viaDrag) state.acc.splice(i, 1);
      else if (i < 0) {
        const g = (ACCESSORIES.find(a => a.id === id) || {}).group;
        if (g) state.acc = state.acc.filter(a => (ACCESSORIES.find(x => x.id === a) || {}).group !== g);
        state.acc.push(id);
      }
    } else if (tab === 'head' && state.head === id && !viaDrag) {
      state.head = 'none';
    } else {
      state[tab] = id;
      if (tab === 'outfit' && id !== 'none') { state.top = 'none'; state.bottom = 'none'; }
      if ((tab === 'top' || tab === 'bottom') && id !== 'none') state.outfit = 'none';
    }
    sfx.equip();
    render(true);
    sparkle(pt);
  }

  /* ---------------- 拖拽 ---------------- */
  const stage = $('#stage');
  function overStage(x, y) { const r = stage.getBoundingClientRect(); return x >= r.left && x <= r.right && y >= r.top && y <= r.bottom; }
  function bindDrag(card) {
    let sx, sy, drag = null, pid = null, moved = false;
    card.addEventListener('pointerdown', e => {
      if (e.button !== undefined && e.button !== 0) return;
      sx = e.clientX; sy = e.clientY; pid = e.pointerId; moved = false; drag = null;
      const move = ev => {
        if (ev.pointerId !== pid) return;
        const dx = ev.clientX - sx, dy = ev.clientY - sy;
        if (!drag && Math.hypot(dx, dy) > 8) {
          if (ev.pointerType === 'touch' && Math.abs(dy) > Math.abs(dx)) { cleanup(); return; }
          moved = true;
          drag = document.createElement('div'); drag.className = 'ghost';
          const th = card.querySelector('.thumb').cloneNode(true); th.style.borderRadius = '0';
          drag.appendChild(th); document.body.appendChild(drag);
          const m0 = card.querySelector('.mini'), m = th.querySelector('.mini');
          if (m && m0) { m._crop = m0._crop; setCrop(m, 96); }
          th.style.width = '96px'; th.style.height = '96px';
          sfx.pick();
          try { card.setPointerCapture(pid); } catch (_) { }
        }
        if (drag) {
          ev.preventDefault();
          drag.style.left = ev.clientX + 'px'; drag.style.top = ev.clientY + 'px';
          stage.classList.toggle('drag-over', overStage(ev.clientX, ev.clientY));
        }
      };
      const up = ev => {
        if (ev.pointerId !== pid) return;
        if (drag) {
          if (overStage(ev.clientX, ev.clientY)) equip(card.dataset.tab, card.dataset.id, true, { x: ev.clientX, y: ev.clientY });
          else sfx.cancel();
        } else if (!moved) {
          equip(card.dataset.tab, card.dataset.id, false, null);
        }
        cleanup();
      };
      const cleanup = () => {
        window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', up); window.removeEventListener('pointercancel', cleanup);
        if (drag) drag.remove(); drag = null; stage.classList.remove('drag-over'); moved = true;
      };
      window.addEventListener('pointermove', move, { passive: false });
      window.addEventListener('pointerup', up);
      window.addEventListener('pointercancel', cleanup);
    });
  }

  /* ---------------- 特效 ---------------- */
  const fx = $('#fx');
  function sparkle(pt) {
    const r = stage.getBoundingClientRect();
    const cx = pt ? pt.x - r.left : r.width * 0.5, cy = pt ? pt.y - r.top : r.height * 0.55;
    const chars = ['✦', '♡', '✧', '★', '❀'];
    for (let i = 0; i < 14; i++) {
      const s = document.createElement('span'); s.className = 'spark';
      s.textContent = chars[i % chars.length];
      const a = Math.PI * 2 * i / 14 + Math.random() * .4, d = 50 + Math.random() * 70;
      s.style.left = cx + 'px'; s.style.top = cy + 'px';
      s.style.setProperty('--dx', Math.cos(a) * d + 'px'); s.style.setProperty('--dy', Math.sin(a) * d + 'px');
      s.style.color = ['#ff7eb0', '#b28bff', '#ffbe4d', '#7fd4bd'][i % 4];
      s.style.fontSize = (14 + Math.random() * 14) + 'px';
      fx.appendChild(s); setTimeout(() => s.remove(), 950);
    }
  }
  function toast(msg) { const t = $('#toast'); t.textContent = msg; t.classList.add('show'); clearTimeout(toast._t); toast._t = setTimeout(() => t.classList.remove('show'), 1800); }

  (function bubbles() {
    const b = $('#bubbles'); const ch = ['♡', '✿', '○', '✦', '❀'];
    for (let i = 0; i < 18; i++) {
      const s = document.createElement('span'); s.textContent = ch[i % ch.length];
      s.style.left = Math.random() * 100 + 'vw'; s.style.fontSize = 12 + Math.random() * 22 + 'px';
      s.style.color = ['#ffb3cf', '#d9c4ff', '#ffffff', '#ffc9dc'][i % 4];
      s.style.animationDuration = 12 + Math.random() * 14 + 's'; s.style.animationDelay = -Math.random() * 20 + 's';
      b.appendChild(s);
    }
  })();

  /* ---------------- 声音（Web Audio 合成，无需外部文件） ---------------- */
  let ctx = null, master = null, musicGain = null, sfxGain = null, musicOn = true, sfxOn = true, musicTimer = null;
  function initAudio() {
    if (ctx) return;
    const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
    ctx = new AC();
    master = ctx.createGain(); master.gain.value = 0.9; master.connect(ctx.destination);
    musicGain = ctx.createGain(); musicGain.gain.value = 0.22; musicGain.connect(master);
    sfxGain = ctx.createGain(); sfxGain.gain.value = 0.5; sfxGain.connect(master);
  }
  const mtof = m => 440 * Math.pow(2, (m - 69) / 12);
  function tone(freq, t, dur, type, vol, dest, attack = 0.005) {
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type; o.frequency.setValueAtTime(freq, t);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(dest); o.start(t); o.stop(t + dur + 0.05);
    return o;
  }
  function bell(m, t, dur, vol, dest) { tone(mtof(m), t, dur, 'sine', vol, dest); tone(mtof(m) * 2.01, t, dur * 0.5, 'sine', vol * 0.25, dest); tone(mtof(m) * 3.98, t, dur * 0.25, 'triangle', vol * 0.08, dest); }

  // 原创八音盒旋律（C 大调五声为主），每格为八分音符，0 为休止
  const MEL = [76, 79, 81, 79, 76, 74, 72, 74, 76, 79, 84, 83, 81, 79, 76, 0,
    77, 81, 84, 81, 79, 76, 74, 76, 72, 74, 76, 79, 72, 0, 0, 0,
    76, 79, 81, 84, 83, 81, 79, 76, 77, 76, 74, 72, 74, 0, 79, 0,
    81, 79, 77, 76, 74, 76, 79, 74, 72, 76, 79, 84, 84, 0, 0, 0];
  const BASS = [48, 45, 41, 43, 48, 45, 41, 43];
  const CHORD = [[60, 64, 67], [57, 60, 64], [53, 57, 60], [55, 59, 62], [60, 64, 67], [57, 60, 64], [53, 57, 60], [55, 59, 62]];
  const STEP = 60 / 100 / 2; // 100 BPM 八分音符
  let step = 0, nextT = 0;
  function scheduler() {
    while (nextT < ctx.currentTime + 0.25) {
      const i = step % MEL.length, bar = Math.floor(i / 8);
      if (MEL[i]) bell(MEL[i], nextT, 1.1, 0.32, musicGain);
      if (i % 8 === 0) { tone(mtof(BASS[bar]), nextT, STEP * 7, 'triangle', 0.22, musicGain, 0.03); }
      if (i % 4 === 2) CHORD[bar].forEach(n => tone(mtof(n), nextT, STEP * 1.6, 'sine', 0.05, musicGain, 0.02));
      nextT += STEP; step++;
    }
  }
  function startMusic() { if (!ctx || musicTimer) return; nextT = ctx.currentTime + 0.1; musicTimer = setInterval(scheduler, 60); }
  function stopMusic() { clearInterval(musicTimer); musicTimer = null; }

  const sfx = {
    _ok() { return ctx && sfxOn; },
    click() { if (!this._ok()) return; const t = ctx.currentTime; const o = tone(620, t, 0.12, 'sine', 0.5, sfxGain); o.frequency.exponentialRampToValueAtTime(980, t + 0.08); },
    pick() { if (!this._ok()) return; const t = ctx.currentTime; tone(520, t, 0.1, 'triangle', 0.35, sfxGain); tone(780, t + 0.05, 0.12, 'triangle', 0.3, sfxGain); },
    cancel() { if (!this._ok()) return; const t = ctx.currentTime; const o = tone(500, t, 0.2, 'triangle', 0.3, sfxGain); o.frequency.exponentialRampToValueAtTime(260, t + 0.18); },
    equip() { if (!this._ok()) return; const t = ctx.currentTime;[84, 88, 91, 96].forEach((m, i) => bell(m, t + i * 0.055, 0.35, 0.28, sfxGain)); },
    save() {
      if (!this._ok()) return; const t = ctx.currentTime;
      const len = ctx.sampleRate * 0.08, buf = ctx.createBuffer(1, len, ctx.sampleRate), d = buf.getChannelData(0);
      for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len);
      const n = ctx.createBufferSource(), g = ctx.createGain(); g.gain.value = 0.35; n.buffer = buf; n.connect(g); g.connect(sfxGain); n.start(t);
      [79, 84, 88, 91].forEach((m, i) => bell(m, t + 0.12 + i * 0.09, 0.6, 0.3, sfxGain));
    }
  };

  $('#musicBtn').onclick = () => {
    initAudio(); musicOn = !musicOn; $('#musicBtn').classList.toggle('off', !musicOn);
    if (musicOn) startMusic(); else stopMusic(); sfx.click(); toast(musicOn ? '背景音乐 开' : '背景音乐 关');
  };
  $('#sfxBtn').onclick = () => { initAudio(); sfxOn = !sfxOn; $('#sfxBtn').classList.toggle('off', !sfxOn); sfx.click(); toast(sfxOn ? '按钮音效 开' : '按钮音效 关'); };

  /* ---------------- 保存造型 ---------------- */
  function loadImg(src) { return new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = src; }); }
  async function drawLayer(c, l) {
    if (l.t === 'img') { c.save(); if (l.fx) c.filter = l.fx.replace('5px 5px', (5 * W / 950).toFixed(1) + 'px ' + (5 * W / 950).toFixed(1) + 'px'); c.drawImage(await loadImg(l.src), 0, 0, W, H); c.restore(); return; }
    const url = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svgWrap(uniq(l.svg)));
    const im = await loadImg(url);
    if (!l.mask) { c.drawImage(im, 0, 0, W, H); return; }
    const off = document.createElement('canvas'); off.width = W; off.height = H;
    const oc = off.getContext('2d'); oc.drawImage(im, 0, 0, W, H);
    oc.globalCompositeOperation = 'destination-in'; oc.drawImage(await loadImg(A.torso_mask), 0, 0, W, H);
    c.drawImage(off, 0, 0);
  }
  async function renderToCanvas(s) {
    const cv = document.createElement('canvas'); cv.width = W; cv.height = H; const c = cv.getContext('2d');
    for (const sl of SLOTS) for (const l of slotLayers(sl, s)) await drawLayer(c, l);
    c.font = 'bold 28px "PingFang SC","Microsoft YaHei",sans-serif'; c.fillStyle = 'rgba(232,97,154,.75)'; c.textAlign = 'right';
    c.fillText('♡ 百变聂星', W - 28, H - 26);
    return cv;
  }
  const LS = 'cottonDollLooks';
  let memLooks = [];
  const getLooks = () => { try { return JSON.parse(localStorage.getItem(LS)) || memLooks; } catch (_) { return memLooks; } };
  const setLooks = l => { memLooks = l; try { localStorage.setItem(LS, JSON.stringify(l)); } catch (_) { } };
  function showSaved(url) {
    let m = document.getElementById('saveModal');
    if (!m) {
      m = document.createElement('div'); m.id = 'saveModal'; m.className = 'save-modal';
      m.innerHTML = '<div class="save-box"><div class="save-title">✨ 造型完成啦 ✨</div><img alt="我的棉花娃娃"><div class="save-tip">手机上长按图片即可保存到相册</div><div class="save-btns"><a class="candy gold" download="我的棉花娃娃.png">下载图片</a><button class="candy">继续换装</button></div></div>';
      m.querySelector('button').onclick = () => { sfx.click(); m.classList.remove('show'); };
      m.onclick = e => { if (e.target === m) m.classList.remove('show'); };
      document.body.appendChild(m);
    }
    m.querySelector('img').src = url; m.querySelector('a').href = url;
    m.classList.add('show');
  }

  $('#saveBtn').onclick = async () => {
    initAudio(); sfx.save();
    const f = document.createElement('div'); f.className = 'flash'; fx.appendChild(f); setTimeout(() => f.remove(), 520);
    try {
      const cv = await renderToCanvas(state);
      const a = document.createElement('a');
      const d = new Date(), pad = n => String(n).padStart(2, '0');
      a.download = `我的棉花娃娃_${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}_${pad(d.getHours())}${pad(d.getMinutes())}${pad(d.getSeconds())}.png`;
      const url = cv.toDataURL('image/png');
      a.href = url;
      const mobile = /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent);
      if (!mobile) { try { document.body.appendChild(a); a.click(); a.remove(); } catch (_) { } }
      showSaved(url);
      const th = document.createElement('canvas'); th.width = 152; th.height = 176; th.getContext('2d').drawImage(cv, 0, 0, 152, 176);
      const looks = getLooks(); looks.unshift({ s: clone(state), img: th.toDataURL('image/jpeg', 0.82) });
      setLooks(looks.slice(0, 12)); buildGallery();
      toast('造型已保存 ♡');
    } catch (e) { console.error(e); toast('保存失败，请换个浏览器再试'); }
  };
  function buildGallery() {
    const g = $('#gallery'); g.innerHTML = '';
    const looks = getLooks();
    if (!looks.length) { g.innerHTML = '<div class="empty">还没有保存的造型，搭配好后点「保存造型」吧～</div>'; return; }
    looks.forEach((lk, i) => {
      const d = document.createElement('div'); d.className = 'look'; d.title = '点击还原这套造型';
      d.innerHTML = `<img src="${lk.img}" alt=""><button class="del" title="删除">×</button>`;
      d.onclick = e => {
        if (e.target.classList.contains('del')) { e.stopPropagation(); const l = getLooks(); l.splice(i, 1); setLooks(l); sfx.cancel(); buildGallery(); return; }
        initAudio(); state = Object.assign(clone(DEFAULT), clone(lk.s)); sfx.equip(); render(true); sparkle(null); buildGrid(); toast('已还原这套造型');
      };
      g.appendChild(d);
    });
  }

  /* ---------------- 随机 / 重置 ---------------- */
  const pick = arr => arr[Math.floor(Math.random() * arr.length)];
  $('#randomBtn').onclick = () => {
    initAudio();
    state = {
      ...(Math.random() < 0.5 ? { outfit: pick(OUTFITS.slice(1)).id, top: 'none', bottom: 'none' } : { outfit: 'none', top: pick(TOPS.slice(1)).id, bottom: pick(BOTTOMS.slice(1)).id }), hairStyle: pick(HAIR_STYLES).id, hairColor: pick(HAIR_COLORS).id,
      head: pick(HEADWEAR).id, acc: (() => { const out = [], seen = {}; ACCESSORIES.slice().sort(() => Math.random() - .5).forEach(a => { if (out.length >= 4 || Math.random() > 0.3) return; if (a.group && seen[a.group]) return; if (a.group) seen[a.group] = 1; out.push(a.id); }); return out; })(), bg: pick(BACKGROUNDS).id
    };
    sfx.equip(); render(true); sparkle(null); buildGrid();
  };
  $('#resetBtn').onclick = () => { initAudio(); state = clone(DEFAULT); sfx.click(); render(true); buildGrid(); toast('已恢复初始造型'); };

  /* ---------------- 启动 ---------------- */
  render(false);
  buildGrid();
  buildGallery();
  const sp = $('#splashDoll');
  sp.appendChild(mini(state, DOLL_SLOTS, { x: 0, y: 0, w: 950, h: 1100 }, 230));
  $('#startBtn').onclick = () => {
    initAudio(); if (ctx && ctx.state === 'suspended') ctx.resume();
    sfx.equip(); if (musicOn) startMusic();
    $('#splash').classList.add('hide'); setTimeout(() => $('#splash').remove(), 600);
  };
  let rt; window.addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(buildGrid, 200); });
})();
