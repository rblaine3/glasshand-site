// Pixel agents who wander along the footer line with an iPhone or a Mac.
// Purely decorative: the canvas is hidden from assistive tech and ignores the pointer.
(() => {
  const canvas = document.querySelector('[data-agent-walkers]');
  const g = canvas && canvas.getContext('2d');
  if (!g) return;

  const ROWS = 24; // Tallest sprite, its device, and one pixel of bounce.
  const EDGE = 3; // Art pixels kept clear at each end of the line.
  const GAP = 3; // Art pixels between two agents who meet.
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const random = (low, high) => low + Math.random() * (high - low);

  // Same colors as the mascots in the rig demo. Every sprite faces right and is mirrored to walk left.
  const AGENTS = [
    {
      name: 'claude',
      pace: 7,
      colors: { O: '#c77c5d', e: '#3a2922' },
      lid: '#c77c5d',
      body: [
        '..OOOOOOOOOOOO..',
        '..OOOOOOOOOOOO..',
        '..OOOOeOOOOeOO..',
        '..OOOOeOOOOeOO..',
        'OOOOOOOOOOOOOOOO',
        'OOOOOOOOOOOOOOOO',
        '..OOOOOOOOOOOO..',
        '..OOOOOOOOOOOO..',
        '..OOOOOOOOOOOO..',
      ],
      legs: { color: 'O', columns: [3, 5, 10, 12], width: 1, height: 2 },
      device: { kind: 'mac', x: 16, y: -2 },
    },
    {
      name: 'openclaw',
      pace: 9,
      colors: { R: '#cc5b4d', L: '#e88670', D: '#9e4239', m: '#c3e1cd', e: '#2a2c33' },
      lid: '#cc5b4d',
      body: [
        '......R.....R.....',
        '.......R...R......',
        'R..R...RRRRR......',
        'L..R..RRRRRRR.....',
        'RRRR.LLLLLLLLL....',
        '.RRR.RRmmRRmmR.RRR',
        '.RR..RRmeRRmeR.RRR',
        '..RRRRRRRRRRRRRRR.',
        '.....RRRRRRRRRR...',
        '.....DDDDDDDDD....',
        '......RRRRRRR.....',
        '......DDDDDDD.....',
        '.......RRRRR......',
      ],
      legs: { color: 'R', columns: [7, 10], width: 2, height: 2 },
      device: { kind: 'phone', x: 15, y: -3 },
    },
    {
      name: 'codex',
      pace: 6,
      colors: { n: '#1d2a6b', B: '#4f86ee', D: '#16235c', M: '#8ceee3', c: '#8ceee3' },
      lid: '#16235c',
      body: [
        '.....nnn.nnnn....',
        '....nBBBnBBBBn...',
        '..nnBBBBBBBBBBnn.',
        '.nBBBBBBBBBBBBBBn',
        '.nBBBBBBBBBBBBBBn',
        'nBBDDDDDDDDDDDBBn',
        'nBDDDDDDDDDDDDDBn',
        'nBDDDMDDDDDDDDDBn',
        'nBDDDDMDDDDDDDDBn',
        'nBDDDMDDDcccDDDBn',
        'nBBDDDDDDDDDDDBBn',
        '.nBBBBBBBBBBBBBn.',
        '..nnBBBBBBBBBnn..',
        '....nnnnnnnnnnnnn',
        '...nBnBBBBBBBBBBB',
        '...nBnBBBBBBnnnnn',
        '....n.nnnnnnn....',
      ],
      legs: { color: 'n', columns: [6, 10], width: 2, height: 2 },
      device: { kind: 'phone', x: 15, y: 7 },
    },
    {
      name: 'cursor',
      pace: 8,
      colors: { K: '#2b2a27', L: '#efeadf', e: '#2b2a27' },
      lid: '#efeadf',
      body: [
        '.......KK.......',
        '.....KKKKKK.....',
        '...KKKKKKKKKK...',
        '.KKKKKKKKKKKKKK.',
        '.KLLLLLLLLLLLLK.',
        '.KKLLLLLLLLLLLK.',
        '.KKKKLLLeLLeLKK.',
        '.KKKKKLLeLLeLKK.',
        '.KKKKKLLLLLLKKK.',
        '.KKKKKLLLLLLKKKK',
        '.KKKKKLLLLLKKKK.',
        '.KKKKKLLLLKKKKK.',
        '...KKKLLLKKKK...',
        '.....KLLKKK.....',
        '.......KK.......',
      ],
      legs: { color: 'K', columns: [5, 9], width: 2, height: 2, tuck: 2 },
      device: { kind: 'mac', x: 16, y: 2 },
    },
  ];

  const DEVICES = {
    phone: {
      colors: { f: '#2a2c33', s: '#bfd4df', r: '#c9877b', g: '#7ca68b', y: '#d8be7c', d: '#f7f3ea' },
      rows: [
        '.fff.',
        'fsssf',
        'frsgf',
        'fsssf',
        'fysrf',
        'fsssf',
        'fsssf',
        'fdddf',
        '.fff.',
      ],
    },
    mac: {
      colors: { f: '#2a2c33', m: '#efeadf', s: '#7397be', d: '#bfd4df', b: '#a9aca8' },
      rows: [
        '.fffffffff.',
        '.fmmmmmmmf.',
        '.fsssssssf.',
        '.fsssssssf.',
        '.fsssssssf.',
        '.fdddddddf.',
        '.fffffffff.',
        'bbbbbbbbbbb',
      ],
    },
  };

  for (const agent of AGENTS) {
    agent.width = agent.body[0].length;
    agent.height = agent.body.length + agent.legs.height;
    const device = DEVICES[agent.device.kind];
    agent.reach = Math.max(agent.width, agent.device.x + device.rows[0].length);
    agent.blink = random(1, 5);
  }

  let columns = 0;
  let pixel = 0; // CSS pixels per art pixel.
  let time = 0;

  function paint(rows, colors, left, top, flip) {
    for (let row = 0; row < rows.length; row++) {
      const line = rows[row];
      for (let col = 0; col < line.length; col++) {
        const color = colors[line[col]];
        if (!color) continue;
        g.fillStyle = color;
        g.fillRect(left + (flip ? line.length - 1 - col : col), top + row, 1, 1);
      }
    }
  }

  function drawScreen(agent, left, top) {
    if (!agent.using || still) return;
    if (agent.device.kind === 'phone') {
      // A feed that scrolls while the agent reads it.
      const scroll = Math.floor(time * 4);
      for (let row = 0; row < 7; row++) {
        g.fillStyle = (row + scroll) % 3 === 2 ? '#bfd4df' : '#f7f3ea';
        g.fillRect(left + 1, top + 1 + row, 3, 1);
      }
      return;
    }
    // A small window opens, and a pointer hops around it.
    g.fillStyle = '#f7f3ea';
    g.fillRect(left + 3, top + 2, 4, 2);
    const stops = [[3, 2], [6, 3], [5, 2], [7, 4], [4, 3]];
    const [col, row] = stops[Math.floor(time * 2) % stops.length];
    g.fillStyle = '#2a2c33';
    g.fillRect(left + col, top + row, 1, 1);
  }

  function drawAgent(agent) {
    const stride = agent.using ? 0 : agent.step % 4; // 0 and 2 plant the feet; 1 and 3 lift every other one.
    const top = ROWS - agent.height - stride % 2;
    const flip = agent.dir < 0;
    const { columns: legs, width: legWidth, color: legColor, tuck = 0 } = agent.legs;

    g.fillStyle = agent.colors[legColor];
    legs.forEach((col, index) => {
      const lifted = stride === (index % 2 ? 1 : 3);
      const legTop = top + agent.body.length - tuck; // A tucked leg starts behind the body.
      g.fillRect(agent.x + (flip ? agent.width - col - legWidth : col), legTop, legWidth, ROWS - legTop - (lifted ? 1 : 0));
    });

    const colors = { ...agent.colors };
    if (agent.blink < 0) colors.e = agent.lid;
    if (colors.c && Math.floor(time * 2) % 2) colors.c = agent.lid; // Codex's prompt keeps blinking.
    paint(agent.body, colors, agent.x, top, flip);

    const device = DEVICES[agent.device.kind];
    const width = device.rows[0].length;
    const left = flip ? agent.x + agent.width - agent.device.x - width : agent.x + agent.device.x;
    const deviceTop = top + agent.device.y;
    paint(device.rows, device.colors, left, deviceTop, false);
    drawScreen(agent, left, deviceTop);
  }

  function draw() {
    g.clearRect(0, 0, canvas.width, canvas.height);
    for (const agent of AGENTS) drawAgent(agent);
  }

  // The stretch of the line an agent and its device take up while facing a given way.
  function span(agent, dir = agent.dir, x = agent.x) {
    return dir > 0 ? [x, x + agent.reach] : [x + agent.width - agent.reach, x + agent.width];
  }

  const overlap = (a, b, gap = 0) => a[0] < b[1] + gap && b[0] < a[1] + gap;

  function blocked(agent) {
    const next = span(agent, agent.dir, agent.x + agent.dir);
    return AGENTS.some(other => {
      if (other === agent) return false;
      const theirs = span(other);
      const ahead = agent.dir > 0 ? theirs[0] >= agent.x : theirs[1] <= agent.x + agent.width;
      return ahead && overlap(next, theirs, GAP);
    });
  }

  // Turning swings the device to the agent's other side, so it needs room as well.
  function canTurn(agent) {
    const turned = span(agent, -agent.dir);
    return !AGENTS.some(other => other !== agent && overlap(turned, span(other)));
  }

  function pause(agent, seconds, turnAfter) {
    agent.using = true;
    agent.turnAfter = turnAfter;
    agent.clock = seconds;
  }

  function walk(agent) {
    agent.using = false;
    agent.stroll = Math.round(random(24, 110));
    agent.clock = 1 / agent.pace;
  }

  function tick(agent) {
    if (agent.using) {
      if (agent.turnAfter && !canTurn(agent)) {
        agent.clock = random(0.6, 1.4);
        return;
      }
      if (agent.turnAfter || (Math.random() < 0.35 && canTurn(agent))) agent.dir *= -1;
      walk(agent);
      return;
    }
    agent.clock += 1 / agent.pace;
    const [left, right] = span(agent, agent.dir, agent.x + agent.dir);
    if (left < EDGE || right > columns - EDGE || blocked(agent)) {
      pause(agent, random(1.6, 3.2), true);
      return;
    }
    agent.x += agent.dir;
    agent.step += 1;
    agent.stroll -= 1;
    if (agent.stroll <= 0 && agent.step % 2 === 0) pause(agent, random(2, 4.5), false);
  }

  // Evenly spaced, so nobody starts on top of anyone else.
  function placeAgents() {
    const lane = (columns - EDGE * 2) / AGENTS.length;
    AGENTS.forEach((agent, index) => {
      agent.dir = still || index % 2 === 0 ? 1 : -1;
      agent.x = Math.round(EDGE + lane * index + (lane - agent.reach) / 2);
      agent.step = 0;
      if (still) pause(agent, 0, false);
      else walk(agent);
      agent.stroll = Math.round(random(12, 70));
    });
  }

  function resize() {
    const width = canvas.parentElement.clientWidth;
    const size = width < 640 ? 2 : 3; // Phones get a finer grid, so all four still have room to walk.
    const next = Math.floor(width / size);
    if (next === columns && size === pixel) return;
    const rescaled = size !== pixel;
    pixel = size;
    columns = next;
    canvas.width = columns;
    canvas.height = ROWS;
    canvas.style.width = `${columns * pixel}px`;
    canvas.style.height = `${ROWS * pixel}px`;
    if (rescaled || still || AGENTS.some(agent => span(agent)[1] > columns - EDGE)) placeAgents();
    draw();
  }

  let frame = 0;
  let last = 0;

  function loop(now) {
    frame = requestAnimationFrame(loop);
    const elapsed = Math.min(Math.max(now - last, 0) / 1000, 0.25); // A throttled tab must not teleport anyone.
    last = now;
    time += elapsed;
    for (const agent of AGENTS) {
      agent.clock -= elapsed;
      agent.blink -= elapsed;
      if (agent.blink < -0.14) agent.blink = random(2.5, 7); // Time to the next blink; below zero, eyes shut.
      while (agent.clock <= 0) tick(agent);
    }
    draw();
  }

  resize();
  new ResizeObserver(resize).observe(canvas.parentElement);
  if (still) return;

  // Only animate while the line is on screen.
  new IntersectionObserver(([entry]) => {
    cancelAnimationFrame(frame);
    if (!entry.isIntersecting) return;
    last = performance.now();
    frame = requestAnimationFrame(loop);
  }).observe(canvas);
})();
