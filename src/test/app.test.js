const test = require('node:test');
const assert = require('node:assert');
const app = require('../server');

test('health endpoint works', async () => {
  const server = app.listen(0);
  await new Promise((resolve) => server.once('listening', resolve));

  const url = `http://localhost:${server.address().port}`;
  const res = await fetch(url + '/health');
  server.close();

  assert.equal(res.status, 200);
});