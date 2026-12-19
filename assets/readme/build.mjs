// As artes em pixel (art/) foram geradas no PixelLab e vão embutidas nos SVGs, porque o GitHub não carrega imagem externa dentro de SVG.
// Gera os painéis animados do README (capa, terminal, projetos, stack, carreira, formação e contato). Uso: node assets/readme/build.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const OUT = dirname(fileURLToPath(import.meta.url));
const C = { bg: '#0a1016', bar: '#111a22', line: '#243440', ink: '#dbe7ee', dim: '#8094a1', amber: '#ffb454', green: '#3ddc97', cyan: '#5ad1e6' };
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

// textLength trava a largura, então o layout não muda conforme a fonte do sistema
const label = (fs) => (x, y, s, fill, extra = '') =>
  `<text x="${x}" y="${y}" fill="${fill}" textLength="${(s.length * fs * 0.6).toFixed(1)}"${extra}>${esc(s)}</text>`;
const BOLD = ' font-weight="700"';

// Moldura comum: fundo, cantos de mira e estilos de animação
function frame({ W, H, fs, title, desc = '', defs = '', body }) {
  const b = Math.min(18, H / 4);
  const corner = (x, y, dx, dy) => `<path d="M${x} ${y + b * dy}V${y}H${x + b * dx}"/>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" font-family="ui-monospace,SFMono-Regular,Menlo,Consolas,'DejaVu Sans Mono',monospace" font-size="${fs}">
<title>${esc(title)}</title>${desc && `<desc>${esc(desc)}</desc>`}
<style>
text{white-space:pre}
.show{animation:on .01s both}
.cursor{animation:blink 1.1s steps(1) infinite}
.led{animation:pulse 1.6s ease-in-out infinite}
.sweep{animation:sweep 7s linear infinite}
.scan{animation:scan 12s linear infinite both}
.key{animation:key 3.6s linear infinite both}
.wave{animation:wave 4s linear infinite}
.tide{animation:tide 9s ease-in-out infinite}
.lift{animation:lift 2.4s ease-in-out infinite}
.rain{animation:rain .9s linear infinite}
.bug{animation:bug 2.8s steps(1) infinite}
.off{animation:off 2s steps(1) infinite}
.mascot{animation:mascot 4.8s step-end infinite}
.stage{animation:stage 8s linear infinite both}
.hop{animation:hop 8s linear infinite both}
.climb{animation:climb 6s ease-in-out infinite both}
@keyframes on{from{opacity:0}to{opacity:1}}
@keyframes type{from{transform:translateX(0)}to{transform:translateX(var(--w))}}
@keyframes blink{0%,55%{opacity:1}56%,100%{opacity:0}}
@keyframes pulse{0%,100%{opacity:1}50%{opacity:.25}}
@keyframes sweep{from{transform:translateY(0)}to{transform:translateY(${H}px)}}
@keyframes scan{0%,9%,100%{opacity:0}3%,6%{opacity:1}}
@keyframes key{0%,14%,100%{opacity:0}4%,10%{opacity:1}}
@keyframes wave{to{transform:translateX(-56px)}}
@keyframes tide{0%,100%{transform:translateY(6px)}50%{transform:translateY(-12px)}}
@keyframes lift{0%,100%{transform:translateY(16px)}45%,60%{transform:translateY(-12px)}}
@keyframes rain{to{transform:translate(-80px,216px)}}
@keyframes bug{0%,60%,100%{opacity:1}65%{opacity:0}70%{opacity:1}75%{opacity:0}80%{opacity:1}}
@keyframes off{0%,55%{opacity:0}56%,100%{opacity:1}}
@keyframes mascot{${Array.from({ length: 12 }, (_, i) => `${i * 5}%{transform:translateX(calc(var(--f) * ${-i}))}`).join('')}60%,100%{transform:translateX(0)}}
@keyframes stage{0%,27%,100%{opacity:0}3%,23%{opacity:1}}
@keyframes hop{0%{opacity:0;transform:translate(0)}2%{opacity:1}9%{opacity:1;transform:translate(var(--dx),var(--dy))}11%,100%{opacity:0;transform:translate(var(--dx),var(--dy))}}
@keyframes climb{0%{transform:translateY(0);opacity:0}10%,85%{opacity:1}100%{transform:translateY(var(--up));opacity:0}}
@media (prefers-reduced-motion:reduce){*{animation:none!important}.cover,.sweep,.scan,.key,.climb,.off,.flash,.stage,.hop{display:none}}
</style>
<defs>${defs}<clipPath id="frame"><rect x="5" y="5" width="${W - 10}" height="${H - 10}" rx="8"/></clipPath></defs>
<g clip-path="url(#frame)">
<rect width="${W}" height="${H}" fill="${C.bg}"/>
${body}
</g>
<rect x="5" y="5" width="${W - 10}" height="${H - 10}" rx="8" fill="none" stroke="${C.line}"/>
<g fill="none" stroke="${C.cyan}" stroke-width="2">${corner(1, 1, 1, 1)}${corner(W - 1, 1, -1, 1)}${corner(1, H - 1, 1, -1)}${corner(W - 1, H - 1, -1, -1)}</g>
</svg>
`;
}

const png = (file) => `data:image/png;base64,${readFileSync(join(OUT, 'art', `${file}.png`)).toString('base64')}`;
const sprite = (file, w, h, x = 0, y = 0) => `<image href="${png(file)}" x="${x}" y="${y}" width="${w}" height="${h}" style="image-rendering:pixelated"/>`;

// Letras de 5 x 7 pixels
const GLYPHS = {
  A: '01110 10001 10001 11111 10001 10001 10001', B: '11110 10001 10001 11110 10001 10001 11110',
  C: '01111 10000 10000 10000 10000 10000 01111', D: '11110 10001 10001 10001 10001 10001 11110',
  E: '11111 10000 10000 11110 10000 10000 11111', F: '11111 10000 10000 11110 10000 10000 10000',
  G: '01111 10000 10000 10011 10001 10001 01111', H: '10001 10001 10001 11111 10001 10001 10001',
  I: '11111 00100 00100 00100 00100 00100 11111', L: '10000 10000 10000 10000 10000 10000 11111',
  M: '10001 11011 10101 10101 10001 10001 10001', N: '10001 11001 10101 10011 10001 10001 10001',
  O: '01110 10001 10001 10001 10001 10001 01110', Q: '01110 10001 10001 10001 10101 10010 01101',
  R: '11110 10001 10001 11110 10100 10010 10001', S: '01111 10000 10000 01110 00001 00001 11110',
  U: '10001 10001 10001 10001 10001 10001 01110', V: '10001 10001 10001 10001 10001 01010 00100',
  '?': '01110 10001 00001 00110 00100 00000 00100', ' ': '',
};
function pixelText(s, x, y, cell, fill) {
  let d = '';
  const dot = (cx, cy) => { d += `M${x + cx * cell} ${y + cy * cell}h${cell}v${cell}h-${cell}z`; };
  [...s].forEach((ch, i) => {
    const base = ch.normalize('NFD')[0];
    GLYPHS[base].split(' ').forEach((row, ry) => [...row].forEach((on, rx) => on === '1' && dot(i * 6 + rx, ry)));
    if (base !== ch) { dot(i * 6 + 3, -3); dot(i * 6 + 2, -2); } // acento agudo
  });
  return `<path d="${d}" fill="${fill}"/>`;
}

const LAYOUTS = {
  desktop: {
    W: 880, fs: 16, lh: 26, pad: 32, cellCols: 54, metricX: 300, liveX: 300,
    who: ['Luís Fernando da Silveira', 'QA Lead e IA aplicada a testes na AI/R Webjump', 'Crio agentes de IA que testam software e abrem bugs'],
    foot: ['claude code · mcp · playwright · cypress', 'Claude Certified Architect'],
  },
  mobile: {
    W: 440, fs: 15, lh: 25, pad: 20, cellCols: 27, metricX: 232, liveX: 232,
    who: ['Luís Fernando da Silveira', 'QA Lead + IA na AI/R Webjump', 'Crio agentes de IA que testam software'],
    foot: ['Claude Certified Architect'],
  },
};

// [rótulo, valor, detalhe que só cabe no desktop]
const METRICS = [
  ['rotas de API com IA', '160 de 162 cobertas', '3 serviços, com Newman'],
  ['suíte de API', '2.169 requests', '1.840 nos primeiros 10 dias'],
  ['cenários E2E com IA', '472 em 54 dias', 'pico de 350 em 5 semanas'],
  ['bugs no E2E', '19 capturados'],
  ['defeitos na API', '12 grupos', 'incluindo falhas de autorização'],
  ['regressão E2E', '1h20 → 22 min'],
];
const ROUTES = { total: 162, covered: 160 };
const SITES = ['calculecerto.com', 'aquaramonitor.com', 'treinora.vercel.app'];

function build({ W, fs, lh, pad, cellCols, metricX, liveX, who, foot }) {
  const cw = fs * 0.6;
  const out = [];
  let y = 44 + lh + 6;
  let t = 0.4; // relógio da animação, em segundos

  const text = label(fs);
  const show = (inner) => out.push(`<g class="show" style="animation-delay:${t.toFixed(2)}s">${inner}</g>`);

  const command = (cmd) => {
    const x = pad + cw * 2;
    const w = cmd.length * cw;
    const dur = cmd.length * 0.05;
    show(text(pad, y, '$', C.amber, ' font-weight="700"'));
    t += 0.2;
    show(text(x, y, cmd, C.ink, ' font-weight="700"'));
    // a capa da cor do fundo desliza em passos e revela uma letra por vez
    out.push(`<g class="clip" clip-path="url(#row${Math.round(y)})"><rect class="cover" x="${x}" y="${y - fs}" width="${(w + 4).toFixed(1)}" height="${fs + 7}" fill="${C.bg}" style="--w:${(w + 4).toFixed(1)}px;animation:type ${dur.toFixed(2)}s steps(${cmd.length}) ${t.toFixed(2)}s both"/></g>`);
    clips.push(`<clipPath id="row${Math.round(y)}"><rect x="${x}" y="${y - fs}" width="${(w + 4).toFixed(1)}" height="${fs + 7}"/></clipPath>`);
    t += dur + 0.2;
    y += lh;
  };
  const clips = [];

  command('whoami');
  who.forEach((s, i) => { show(text(pad, y, s, i === 0 ? C.cyan : i === 1 ? C.ink : C.dim, i === 0 ? ' font-weight="700"' : '')); t += 0.12; y += lh; });
  y += lh * 0.5;

  command('qa --resultados');
  const metric = ([k, v, more]) => {
    show(text(pad, y, '✓', C.green) + text(pad + cw * 2, y, k, C.dim) + text(metricX, y, v, C.ink, ' font-weight="700"') + (more && W > 600 ? text(metricX + (v.length + 2) * cw, y, more, C.dim) : ''));
    t += 0.15; y += lh;
  };
  metric(METRICS[0]);

  // Uma célula por rota: as cobertas acendem em sequência, as descobertas ficam em âmbar
  const gap = 3;
  const size = (W - pad * 2 - gap * (cellCols - 1)) / cellCols;
  const top = y - fs + 5;
  const start = t;
  for (let i = 0; i < ROUTES.total; i++) {
    const x = (pad + (i % cellCols) * (size + gap)).toFixed(2);
    const cy = (top + Math.floor(i / cellCols) * (size + gap)).toFixed(2);
    const box = `x="${x}" y="${cy}" width="${size.toFixed(2)}" height="${size.toFixed(2)}" rx="1.5"`;
    if (i >= ROUTES.covered) { out.push(`<rect ${box} fill="${C.amber}"/>`); continue; }
    const pulse = (i * 37) % 11 === 0;
    const on = `on .25s ${(start + i * 0.014).toFixed(2)}s both`;
    out.push(`<rect ${box} fill="${C.line}"/><rect ${box} fill="${C.green}" style="animation:${on}${pulse ? `,pulse ${2.4 + (i % 5) * 0.5}s ${(start + 3 + (i % 7) * 0.4).toFixed(1)}s ease-in-out infinite` : ''}"/>`);
  }
  t += 2.5;
  y = top + Math.ceil(ROUTES.total / cellCols) * (size + gap) + fs + 6;
  METRICS.slice(1).forEach(metric);
  y += lh * 0.5;

  command('ls ~/projetos');
  SITES.forEach((s, i) => {
    show(text(pad, y, s, C.cyan) + `<circle class="led" cx="${liveX + 5}" cy="${y - fs * 0.32}" r="4.5" fill="${C.green}" style="animation-delay:${i * 0.35}s"/>` + text(liveX + 18, y, 'no ar', C.green));
    t += 0.15; y += lh;
  });
  y += lh * 0.5;

  show(text(pad, y, '$', C.amber, ' font-weight="700"') + `<rect class="cursor" x="${pad + cw * 2}" y="${y - fs + 2}" width="${cw}" height="${fs + 2}" fill="${C.ink}"/>`);

  const footY = Math.round(y + lh * 0.9);
  const H = footY + 36;
  const k = W > 600 ? 2 : 1;
  const mascot = `<g transform="translate(${W - 96 * k - (k === 2 ? 24 : 8)} ${footY - 85 * k}) scale(${k})" clip-path="url(#one)"><g class="mascot" style="--f:96px">${sprite('mascote', 1152, 96)}</g></g>`;
  const since = 'qa desde 2020';
  return frame({
    W, H, fs,
    title: 'Terminal de Luís Fernando da Silveira',
    desc: 'QA Lead e IA aplicada a testes na AI/R Webjump. Resultados com IA: 160 de 162 rotas de API cobertas, com 2.169 requests, 1.840 deles nos primeiros 10 dias, 472 cenários E2E em 54 dias, com pico de 350 em 5 semanas, 19 bugs capturados, 12 grupos de defeitos na API. Também: regressão E2E de 1h20 para 22 minutos. Projetos no ar: calculecerto.com, aquaramonitor.com e treinora.vercel.app.',
    defs: `${clips.join('')}<clipPath id="one"><rect width="96" height="96"/></clipPath><linearGradient id="beam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${C.cyan}" stop-opacity="0"/><stop offset="1" stop-color="${C.cyan}" stop-opacity=".09"/></linearGradient>`,
    body: `<rect width="${W}" height="40" fill="${C.bar}"/>
<rect y="${footY}" width="${W}" height="36" fill="${C.bar}"/>
<circle class="led" cx="${pad + 4}" cy="22" r="4.5" fill="${C.amber}"/>
${text(pad + 20, 27, 'luis@qa: ~', C.ink)}
${text(W - pad - since.length * cw, 27, since, C.dim)}
${out.join('\n')}
${mascot}
${text(pad, footY + 21, foot[0], C.dim)}
${foot[1] ? text(W - pad - foot[1].length * cw, footY + 21, foot[1], C.amber) : ''}
<rect class="sweep" y="-70" width="${W}" height="70" fill="url(#beam)"/>`,
  });
}

const SIZES = {
  desktop: { W: 880, fs: 16, lh: 26, pad: 32, wide: true },
  mobile: { W: 440, fs: 15, lh: 24, pad: 20, wide: false },
};

function wrap(s, max) {
  const lines = [''];
  for (const word of s.split(' ')) {
    const last = lines[lines.length - 1];
    if (last && last.length + word.length + 1 > max) lines.push(word);
    else lines[lines.length - 1] = last ? `${last} ${word}` : word;
  }
  return lines;
}

// Ilustrações dos projetos, todas desenhadas em uma área de 168 x 88
const ART = {
  calculadora() {
    let keys = '';
    for (let i = 0; i < 18; i++) {
      const box = `x="${(i % 6) * 28.6}" y="${32 + Math.floor(i / 6) * 19.5}" width="25" height="16" rx="2"`;
      keys += `<rect ${box} fill="${C.line}"/><rect class="key" ${box} fill="${i === 17 ? C.amber : C.cyan}" style="animation-delay:${((i * 7) % 18) * 0.2}s"/>`;
    }
    return `<rect width="168" height="26" rx="2" fill="${C.bar}" stroke="${C.line}"/>${label(15)(60, 18, 'R$ 2.750,00', C.green, `${BOLD} font-size="15"`)}${keys}`;
  },
  reservatorio() {
    let d = 'M-4 40';
    for (let x = -4; x < 240; x += 56) d += 'q14 -9 28 0t28 0';
    const marks = [12, 28, 44, 60, 76].map((y, i) => `<path d="M0 ${y}H${i % 2 ? 8 : 14}" stroke="${C.dim}"/>`).join('');
    return `<g clip-path="url(#tank)"><rect width="168" height="88" fill="${C.bar}"/><g class="tide"><path class="wave" d="${d}V130H-4Z" fill="${C.cyan}" opacity=".35"/><path class="wave" d="${d}V130H-4Z" fill="${C.cyan}" opacity=".55" transform="translate(0 8)" style="animation:none"/></g></g><rect x=".5" y=".5" width="167" height="87" rx="3" fill="none" stroke="${C.line}"/>${marks}`;
  },
  treino() {
    const plate = (x, h) => `<rect x="${x}" y="${38 - h / 2}" width="9" height="${h}" rx="2" fill="${C.amber}"/>`;
    const sets = [0, 1, 2, 3].map((i) => `<rect x="${52 + i * 17}" y="80" width="13" height="5" rx="1" fill="${C.line}"/><rect class="led" x="${52 + i * 17}" y="80" width="13" height="5" rx="1" fill="${C.green}" style="animation-delay:${i * 0.4}s"/>`).join('');
    return `<g class="lift"><rect x="4" y="36" width="160" height="4" rx="2" fill="${C.dim}"/>${plate(14, 28)}${plate(26, 44)}${plate(133, 44)}${plate(145, 28)}</g>${sets}`;
  },
};

const PROJECTS = [
  { file: 'calcule-certo', name: 'Calcule Certo', url: 'calculecerto.com', art: 'calculadora', text: '15 calculadoras trabalhistas e financeiras, com cálculo feito no navegador.', tech: 'Next.js · TypeScript · Jest · Playwright' },
  { file: 'aquara', name: 'Aquara', url: 'aquaramonitor.com', art: 'reservatorio', text: 'Mostra se a conta de luz tende a subir, a partir do nível dos reservatórios.', tech: 'Next.js · PostgreSQL · dados do ONS' },
  { file: 'treinora', name: 'Treinora', url: 'treinora.vercel.app', art: 'treino', text: 'App de treinos para personal trainers e alunos.', tech: 'Expo · React Native · Supabase' },
];

function card(p, { W, fs, lh, pad, wide }) {
  const text = label(fs);
  const name = label(22)(pad + 18, 44, p.name, C.ink, `${BOLD} font-size="22"`);
  const led = `<circle class="led" cx="${pad + 5}" cy="37" r="5" fill="${C.green}"/>`;
  const url = wide ? text(pad + 18 + p.name.length * 13.2 + 18, 44, p.url, C.cyan) : text(pad + 18, 68, p.url, C.cyan);
  const art = wide ? `translate(${W - pad - 168} 35)` : `translate(${W - pad - 101} 20) scale(.6)`;
  let y = wide ? 76 : 102;
  let lines = '';
  for (const l of wrap(p.text, wide ? 62 : 44)) { lines += text(pad, y, l, C.ink); y += lh; }
  y = wide ? 136 : y + 8;
  return frame({
    W, H: y + 22, fs, title: p.name, desc: p.text,
    defs: '<clipPath id="tank"><rect width="168" height="88" rx="3"/></clipPath>',
    body: `${led}${name}${url}${lines}${text(pad, y, p.tech, C.dim)}<g transform="${art}">${ART[p.art]()}</g>`,
  });
}

// Painel com barra de título, no mesmo estilo do terminal
function panel({ W, fs, pad }, title, note, H, body, defs = '') {
  const text = label(fs);
  return frame({
    W, H, fs, title, defs,
    body: `<rect width="${W}" height="40" fill="${C.bar}"/>${text(pad, 27, '$', C.amber, BOLD)}${text(pad + fs * 1.2, 27, title, C.ink, BOLD)}${text(W - pad - note.length * fs * 0.6, 27, note, C.dim)}${body}`,
  });
}

const STACK = [
  ['ia', ['Claude Code', 'Agentes', 'Skills e plugins', 'MCP', 'RAG', 'LangChain', 'Copilot']],
  ['testes e2e', ['Playwright', 'Cypress', 'Cucumber', 'Gherkin']],
  ['api e carga', ['Postman', 'Newman', 'K6']],
  ['pipeline', ['GitHub Actions', 'Bitbucket', 'Docker']],
  ['monitoramento', ['New Relic', 'RabbitMQ']],
  ['plataformas', ['Adobe Commerce', 'Salesforce']],
  ['código', ['TypeScript', 'Next.js', 'React', 'PostgreSQL', 'Supabase']],
];

function stack(size) {
  const { W, fs, pad, wide } = size;
  const text = label(fs);
  const chipH = 28;
  const left = wide ? 200 : pad;
  let y = 62;
  let n = 0;
  let body = '';
  for (const [group, items] of STACK) {
    body += text(pad, y + (wide ? 19 : 12), group, C.amber);
    if (!wide) y += 22;
    let x = left;
    for (const item of items) {
      const w = item.length * fs * 0.6 + 20;
      if (x + w > W - pad) { x = left; y += chipH + 8; }
      const box = `x="${x.toFixed(1)}" y="${y}" width="${w.toFixed(1)}" height="${chipH}" rx="4"`;
      body += `<rect ${box} fill="${C.bar}" stroke="${C.line}"/><rect class="scan" ${box} fill="${C.cyan}" fill-opacity=".16" stroke="${C.cyan}" style="animation-delay:${(n++ * 0.48).toFixed(2)}s"/>${text((x + 10).toFixed(1), y + 19, item, C.ink)}`;
      x += w + 8;
    }
    y += chipH + (wide ? 12 : 16);
  }
  return panel(size, 'cat stack.yml', `${n} itens`, y + 12, body);
}

const STAGES = ['lê o Gherkin', 'usa o browser', 'grava o vídeo', 'abre o bug'];
const AI_WORK = [
  ['Skills e plugins de Claude', 'usados pelo time de QA no dia a dia'],
  ['Servidor MCP', 'acompanha a frota de agentes em uso'],
  ['Teste de agentes de IA', 'comportamento, custo e instruções'],
  ['Vídeos de treinamento', 'narrados com voz gerada localmente'],
  ['Auditoria de automações', 'de horas para 8 a 10 minutos'],
  ['Palestra sobre IA', '450 pessoas ao vivo'],
];

// Painel do agente: as etapas acendem em sequência e um sinal passa de uma para a outra
function agents(size) {
  const { W, fs, lh, pad, wide } = size;
  const text = label(fs);
  const k = wide ? 2 : 1.5;
  const robotX = wide ? pad : W - pad - 64 * k;
  const left = wide ? 190 : pad;
  let body = `<g transform="translate(${robotX} ${wide ? 58 : 50}) scale(${k})" clip-path="url(#bot)"><g class="mascot" style="--f:64px">${sprite('robo', 768, 64)}</g></g>`;
  body += label(22)(left, 82, 'QA Autopilot', C.ink, `${BOLD} font-size="22"`);
  let y = 110;
  for (const l of wrap('Agente que criei: executa o teste inteiro, do cenário ao bug aberto no Jira.', wide ? 66 : 31)) { body += text(left, y, l, C.dim); y += lh; }
  y = wide ? 156 : y;

  const gap = wide ? 32 : 18;
  const w = wide ? (W - pad - left - gap * 3) / 4 : W - pad * 2;
  const h = 34;
  STAGES.forEach((s, i) => {
    const x = wide ? left + i * (w + gap) : left;
    const cy = wide ? y : y + i * (h + gap);
    const box = `x="${x}" y="${cy}" width="${w}" height="${h}" rx="4"`;
    const last = i === STAGES.length - 1;
    const tone = last ? C.green : C.cyan;
    if (!last) {
      const [ax, ay] = wide ? [x + w, cy + h / 2] : [x + 24, cy + h];
      body += `<path d="M${ax} ${ay}${wide ? `h${gap}` : `v${gap}`}" stroke="${C.line}" stroke-width="2"/><circle class="hop" cx="${ax}" cy="${ay}" r="4" fill="${C.amber}" style="--dx:${wide ? gap : 0}px;--dy:${wide ? 0 : gap}px;animation-delay:${(i * 2 + 1.4).toFixed(1)}s"/>`;
    }
    const tx = wide ? x + (w - s.length * fs * 0.6) / 2 : x + 14;
    body += `<rect ${box} fill="${C.bar}" stroke="${C.line}"/><rect class="stage" ${box} fill="${tone}" fill-opacity=".18" stroke="${tone}" style="animation-delay:${i * 2}s"/>${text(tx.toFixed(1), cy + 22, s, C.ink)}`;
  });
  y += wide ? h + 46 : STAGES.length * (h + gap) + 18;

  for (const [name, what] of AI_WORK) {
    body += `<rect x="${pad}" y="${y - 10}" width="8" height="8" fill="${C.cyan}"/>${text(pad + 22, y, name, C.ink, BOLD)}`;
    if (!wide) y += 21;
    body += text(wide ? 346 : pad + 22, y, what, C.dim);
    y += wide ? 30 : 31;
  }
  return panel(size, 'agentes --status', wide ? 'Claude Certified Architect' : 'IA + QA', y + 2, body, '<clipPath id="bot"><rect width="64" height="64"/></clipPath>');
}

const CAREER = [
  ['2026', 'Analista QA Sênior III e QA Lead', 'AI/R Webjump'],
  ['2025', 'Analista QA Sênior II', 'AI/R Webjump'],
  ['2024', 'Analista QA Sênior I', 'AI/R Webjump'],
  ['2022', 'Analista QA Pleno', 'AI/R Webjump'],
  ['2021', 'Analista de Testes', 'GVDASA'],
  ['2020', 'Estágio em Teste de Software', 'GVDASA'],
];

function career(size) {
  const { W, fs, pad, wide } = size;
  const text = label(fs);
  const step = wide ? 36 : 52;
  const x = pad + 8;
  const top = 72;
  const bottom = top + step * (CAREER.length - 1);
  let body = `<path d="M${x} ${top}V${bottom}" stroke="${C.line}" stroke-width="3"/><circle class="climb" cx="${x}" cy="${bottom}" r="4" fill="${C.cyan}" style="--up:${top - bottom}px"/>`;
  CAREER.forEach(([year, role, company], i) => {
    const y = top + i * step;
    const now = i === 0;
    body += `<circle cx="${x}" cy="${y}" r="7" fill="${C.bg}" stroke="${now ? C.green : C.cyan}" stroke-width="2.5"/>`;
    if (now) body += `<circle class="led" cx="${x}" cy="${y}" r="3.5" fill="${C.green}"/>`;
    body += text(x + 24, y + 5, year, C.amber) + text(x + 24 + fs * 3.2, y + 5, role, now ? C.ink : '#b7c7d1', now ? BOLD : '');
    body += wide ? text(W - pad - company.length * fs * 0.6, y + 5, company, C.dim) : text(x + 24 + fs * 3.2, y + 26, company, C.dim);
  });
  return panel(size, 'git log carreira', 'HEAD: QA Lead', bottom + (wide ? 34 : 50), body);
}

const EDUCATION = [
  ['Claude Certified Architect', 'Anthropic', 'cert'],
  ['GitHub Copilot', 'Microsoft', 'cert'],
  ['Pós em Qualidade e Teste de Software', 'PUC Minas'],
  ['MBA em Gestão de Projetos', 'USP/Esalq, cursando', 'now'],
  ['MBA em Experiência do Cliente', 'La Salle'],
  ['Ciências da Computação', 'La Salle'],
];

function education(size) {
  const { W, fs, pad, wide } = size;
  const text = label(fs);
  const step = wide ? 32 : 50;
  let y = 74;
  let body = '';
  for (const [name, org, kind] of EDUCATION) {
    body += kind === 'now'
      ? `<circle class="led" cx="${pad + 5}" cy="${y - 5}" r="4.5" fill="${C.amber}"/>`
      : text(pad, y, kind === 'cert' ? '★' : '✓', kind === 'cert' ? C.amber : C.green);
    body += text(pad + 24, y, name, C.ink, kind === 'cert' ? BOLD : '');
    body += wide ? text(W - pad - org.length * fs * 0.6, y, org, C.dim) : text(pad + 24, y + 21, org, C.dim);
    y += step;
  }
  return panel(size, 'cat formacao.md', '2 certificações', y - (wide ? 4 : 2), body);
}

// Efeitos posicionados sobre a arte da capa (coordenadas da imagem de 792 x 336)
function labEffects() {
  let drops = '';
  for (let i = 0; i < 46; i++) {
    const x = 300 + ((i * 67) % 290);
    const y = (i * 89) % 216;
    for (const n of [-1, 0, 1]) drops += `M${x - 80 * n} ${y + 216 * n}l-3 ${7 + (i % 3) * 2}`;
  }
  const leds = [81, 86, 96, 101, 111, 116, 131, 141, 146, 156, 176, 189, 194, 209, 224, 234, 240, 254, 269]
    .flatMap((y, row) => [775, 779, 783].map((x, col) => [x, y, row * 3 + col]))
    .filter(([, , n]) => n % 2 === 0)
    .map(([x, y, n]) => `<rect class="off" x="${x}" y="${y}" width="2" height="3" fill="#070d1c" style="animation-duration:${1 + (n % 5) * 0.45}s;animation-delay:-${(n * 0.37) % 3}s"/>`).join('');
  return `<g clip-path="url(#panes)"><path class="rain" d="${drops}" stroke="#7fd6ee" stroke-opacity=".7" fill="none"/></g>
<g clip-path="url(#screen)"><rect class="sweep" x="530" y="50" width="90" height="5" fill="#9dffcf" fill-opacity=".35" style="animation-duration:5s"/></g>
<path class="bug" d="M533 181v-7h7M552 174h7v7M559 195v7h-7M540 202h-7v-7" stroke="#b3261e" stroke-width="2" fill="none"/>${leds}`;
}
const LAB_DEFS = '<clipPath id="panes"><path d="M301 17h53v182h-53zM363 17h81v182h-81zM452 17h53v119h-53zM452 136h32v63h-32zM301 209h53v47h-53zM363 209h74v29h-74z"/></clipPath><clipPath id="screen"><path d="M535 61h79l-4 60h-78z"/></clipPath>';

// Telhado: os blocos fora do facho acendem em verde, como testes passando
function roofEffects() {
  const cols = [457, 481, 505, 529, 552, 576, 600];
  const tiles = [[0, 121, 21], [1, 145, 22], [5, 242, 21], [6, 266, 21]]
    .flatMap(([row, y, h]) => cols.map((x, c) => [row, x, y, h, c]))
    .filter(([row, , , , c]) => row === 0 || (row === 1 && c >= 3) || (row === 5 && c >= 4) || (row === 6 && c >= 2));
  const flashes = tiles.map(([, x, y, h], i) => `<rect class="scan flash" x="${x}" y="${y}" width="20" height="${h}" fill="${C.green}" fill-opacity=".55" style="animation-duration:6s;animation-delay:${((i * 7) % tiles.length) * 0.3}s"/>`).join('');
  const stars = [[40, 40], [92, 26], [150, 62], [208, 30], [24, 84], [196, 92], [420, 24], [388, 60]]
    .map(([x, y], i) => `<rect class="led" x="${x}" y="${y}" width="2" height="2" fill="${i % 3 ? C.cyan : C.amber}" style="animation-delay:${i * 0.4}s"/>`).join('');
  return `${stars}<path class="led" d="M615 208L437 133V289L615 226Z" fill="#fff3c4" fill-opacity=".14" style="animation-duration:3s"/>${flashes}`;
}

// Faixa com arte: no desktop o texto ocupa a área livre da esquerda, no celular vai acima do recorte
function banner({ W, wide }, { art, title, lines, note, effects, defs = '', top }) {
  const band = wide ? 0 : 110;
  const x = wide ? 28 : 22;
  const y = wide ? top : 28;
  const fs = 14;
  const name = lines.map((l, i) => pixelText(l, x, y + i * 30, 3, i ? C.cyan : C.ink)).join('');
  const noteY = y + lines.length * 30 + (wide ? 14 : 13);
  const width = wide ? 792 : 440;
  return frame({
    W: width, H: 336 + band, fs, title, defs,
    body: `<g transform="translate(${wide ? 0 : -352} ${band})">${sprite(wide ? art : `${art}-mobile`, width, 336, wide ? 0 : 352)}${effects()}</g>${wide ? '' : `<rect width="440" height="${band}" fill="#080b1a"/>`}${name}${label(fs)(x, noteY, note, C.amber)}<rect class="cursor" x="${(x + note.length * fs * 0.6 + 5).toFixed(1)}" y="${noteY - 12}" width="8" height="15" fill="${C.amber}"/>`,
  });
}
const COVER = { art: 'capa', title: 'Luís Fernando da Silveira, QA Lead', lines: ['LUÍS FERNANDO', 'DA SILVEIRA'], note: 'caçando bugs com IA', effects: labEffects, defs: LAB_DEFS, top: 120 };
const CLOSING = { art: 'telhado', title: 'Achou um bug? Me chama', lines: ['ACHOU UM BUG?', 'ME CHAMA'], note: 'contato logo abaixo', effects: roofEffects, top: 112 };

function button(name) {
  const W = 230;
  return frame({
    W, H: 52, fs: 16, title: name,
    body: `${label(16)(22, 32, '>', C.amber, BOLD)}${label(16)(42, 32, name, C.ink, BOLD)}<rect class="cursor" x="${(46 + name.length * 9.6).toFixed(1)}" y="18" width="9" height="17" fill="${C.cyan}"/>`,
  });
}

const save = (file, svg) => writeFileSync(join(OUT, `${file}.svg`), svg);

for (const [name, size] of Object.entries(SIZES)) {
  save(`capa-${name}`, banner(size, COVER));
  save(`rodape-${name}`, banner(size, CLOSING));
  save(`terminal-${name}`, build(LAYOUTS[name]));
  PROJECTS.forEach((p) => save(`${p.file}-${name}`, card(p, size)));
  save(`agentes-${name}`, agents(size));
  save(`stack-${name}`, stack(size));
  save(`carreira-${name}`, career(size));
  save(`formacao-${name}`, education(size));
}
save('linkedin', button('LinkedIn'));
save('email', button('E-mail'));
