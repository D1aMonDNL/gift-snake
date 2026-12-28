// node test.cjs  (needs playwright)
const assert = require('assert'), { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
  const errors = []; p.on('pageerror', e => errors.push(e.message));
  let sock; await p.routeWebSocket('ws://localhost:21213/', ws => { sock = ws; });
  const png = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==', 'base64');
  await p.route(/^https:/, r => r.request().url().includes('eba3a9') || r.request().url().includes('live.png') ? r.fulfill({ body: png, contentType: 'image/png' }) : r.abort());
  await p.goto('file://' + __dirname + '/index.html');
  await p.waitForFunction(() => connected);
  await p.evaluate(() => { const real = frame; frame = () => {}; window.run = sec => { for (let i = 0; i < sec * 5; i++) real(last + 200); }; });   // freeze the loop, drive step() by hand
  await p.waitForTimeout(100);
  const send = async d => { sock.send(JSON.stringify({ event: 'gift', data: { userId: 'u1', nickname: 'Emma', giftType: 1, ...d } })); await p.waitForTimeout(20); };
  const ev = (f, a) => p.evaluate(f, a);

  sock.send('no json'); sock.send('null'); sock.send('{"event":"gift"}');
  for (const [repeatCount, repeatEnd] of [[1, false], [3, false], [3, true]]) await send({ giftName: 'Rose', giftId: 5655, diamondCount: 1, repeatCount, repeatEnd });
  assert.equal(await ev(() => apples.length), 9, 'streak counts each rose once');
  await send({ giftName: 'Rose', giftId: 5655, diamondCount: 1, repeatCount: 2, repeatEnd: true });
  assert.equal(await ev(() => apples.length), 11, 'new streak starts from zero');
  await send({ giftName: 'Unknown gift', giftType: 2, diamondCount: 40, repeatCount: 1 });
  assert.equal(await ev(() => apples.length), 51, 'unlisted gift gives one apple per coin');
  await send({ giftName: 'Ghostfire', giftType: 2, diamondCount: 30, repeatCount: 2 });
  assert.equal(await ev(() => stock.bomb + bombs.length), 100);
  assert.deepEqual(await ev(() => { for (let i = 0; i < 40; i++) stockBoard(); return [apples.length, bombs.length, stock.bomb]; }), [51, 60, 40]);
  assert.equal(await ev(() => totals.good.get('Emma')), 45);

  const clean = 'stock = { apple: 0, bomb: 0 }; waiting = []; apples = []; bombs = []; newRound(); wins = losses = 0;';
  // twenty apples of 1 point make one length; start at 18
  const eat = await ev(c => { eval(c); points = 18; const out = []; for (let i = 0; i < 2; i++) { apples = [[snake[0][0] + 1, 8]]; step(); out.push([snake.length, points]); } return out; }, clean);
  assert.deepEqual(eat, [[4, 19], [5, 0]]);
  assert.deepEqual(await ev(c => { eval(c); snake.push([4, 8], [3, 8]); bombs = [Object.assign([9, 8], { age: 0, left: 9 })]; apples = [[0, 0]]; step(); draw(0); return [alive, snake.length, bombs.length]; }, clean), [true, 5, 0], 'bomb costs one length');

  await ev(clean);
  await send({ giftName: 'Doughnut', giftType: 2, diamondCount: 30, repeatCount: 10 });
  assert.deepEqual(await ev(() => { draw(0); return [apples.length, stock.apple]; }), [332, 174], 'apples land at once until the field is full');
  assert.deepEqual(await ev(() => { const tail = snake.at(-1); step(); stockBoard(); draw(0); return [apples.length, stock.apple, apples.some(a => same(a, tail))]; }), [332, 173, true], 'the next apple lands behind the snake');
  await send({ giftName: 'TikTok', giftType: 2, diamondCount: 1, repeatCount: 1 });
  assert.deepEqual(await ev(() => { step(); stockBoard(); return [bombs.length, apples.length + stock.apple]; }), [1, 504], 'a bomb still gets in on a full field');

  await send({ giftName: 'Corgi', giftType: 2, diamondCount: 299, repeatCount: 1, giftPictureUrl: 'https://x.test/live.png' });
  await p.waitForFunction(() => GIFTS[7].picture);
  assert.deepEqual(await ev(() => { draw(0); return GIFTS.map(d => !!d.picture); }), [true, false, false, false, false, false, false, true], 'picture from TikTok, emoji when it fails, learned from a live gift');
  await ev(clean);
  await send({ giftName: 'Hand Heart', giftType: 2, diamondCount: 100, repeatCount: 1 });
  await send({ giftName: 'Corgi', giftType: 2, diamondCount: 299, repeatCount: 1 });
  assert.deepEqual(await ev(() => [alive, safes, losses]), [true, 0, 0], 'safe stops one reset');
  await send({ giftName: 'Corgi', giftType: 2, diamondCount: 299, repeatCount: 1 });
  assert.deepEqual(await ev(() => { const at = String(snake); run(4); return [alive, resets, losses, String(snake) === at, Math.abs(resetLeft - 6) < 1]; }), [true, 1, 0, true, true], 'reset counts down while the game stands still');
  await send({ giftName: 'Hand Heart', giftType: 2, diamondCount: 100, repeatCount: 1 });
  assert.deepEqual(await ev(() => [alive, resets, safes, losses]), [true, 0, 0, 0], 'safe stops a running reset');
  await send({ giftName: 'Corgi', giftType: 2, diamondCount: 299, repeatCount: 1 });
  assert.deepEqual(await ev(() => { snake.push([0, 0]); run(10.4); return [alive, resets, losses, snake.length, JSON.parse(localStorage.counter).losses]; }), [true, 0, 1, 4, 1], 'after 10 seconds a new round starts and the loss is remembered');
  await ev(() => end(false));
  await send({ giftName: 'Hand Heart', giftType: 2, diamondCount: 100, repeatCount: 1 });
  assert.deepEqual(await ev(() => { draw(0); newRound(); return [alive, safes, snake.length]; }), [true, 1, 4], 'gift between rounds counts next round');
  assert.equal(await ev(c => { eval(c); manualUntil = 1e12; snake = [[23, 5], [22, 5], [21, 5]]; dir = DIRS.right; step(); manualUntil = 0; return alive; }, clean), false, 'wall');
  await p.keyboard.press('1');
  assert.equal(await ev(() => testUsed), false, 'test keys are off while connected');

  await ev(() => { for (let v = 0.021; v < 0.1; v += 0.001) for (let n = 0; n < 1300; n += 100) { eased.safe = v; draw(n); } });   // a shield fading in or out never breaks the drawing
  // the autopilot wins every round nobody interferes with
  const r = await ev(() => { stock = { apple: 0, bomb: 0 }; waiting = []; apples = []; bombs = []; let out = [];
    for (let k = 0; k < 3; k++) { newRound(); for (let i = 0; alive && i < 200000; i++) { const next = (loop[id(snake[0])] + 1) % L; step(); if (loop[id(snake[0])] !== next) throw Error('left the route'); if (i % 50 === 0) { animate(.05); draw(i); } } if (new Set(snake.map(id)).size !== L) throw Error('board not full'); out.push(won); } return out; });
  assert.deepEqual(r, Array(3).fill(true));
  assert.deepEqual(errors, []);
  await b.close(); console.log('ok');
})().catch(e => { console.error(e); process.exit(1); });
