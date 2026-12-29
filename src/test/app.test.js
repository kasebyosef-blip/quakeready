const test = require('node:test');
const assert = require('node:assert');
const app = require('../server');

let server;
let url;

test.before(async () => {
  server = app.listen(0);
  await new Promise((resolve) => server.once('listening', resolve));
  url = `http://localhost:${server.address().port}`;
});

test.after(() => server.close());

function check(body) {
  return fetch(url + '/check', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
}

test('health endpoint works', async () => {
  const res = await fetch(url + '/health');
  assert.equal(res.status, 200);
});

test('half of the water for 2 people gives a score of 10', async () => {
  const res = await check({ people: 2, bag: { water: 4 } });
  const body = await res.json();
  assert.equal(res.status, 200);
  assert.equal(body.score, 10);
  assert.equal(body.missing.length, 5);
});

test('a family of 0 people is refused', async () => {
  const res = await check({ people: 0, bag: {} });
  assert.equal(res.status, 400);
});
