const express = require('express');
const client = require('prom-client');
const app = express();

const requests = new client.Counter({
  name: 'http_requests_total',
  help: 'Number of requests',
  labelNames: ['path', 'status'],
});

const duration = new client.Histogram({
  name: 'http_request_duration_seconds',
  help: 'Response time in seconds',
  labelNames: ['path'],
});

app.use((req, res, next) => {
  const start = Date.now();
  res.on('finish', () => {
    let level = 'info';
    if (res.statusCode >= 500) level = 'error';
    else if (res.statusCode >= 400) level = 'warn';
    requests.inc({ path: req.path, status: res.statusCode });
    duration.observe({ path: req.path }, (Date.now() - start) / 1000);
    console.log(JSON.stringify({
      time: new Date().toISOString(),
      level,
      method: req.method,
      path: req.path,
      status: res.statusCode,
      ms: Date.now() - start,
      studentId: '20232022055',
    }));
  });
  next();
});
app.use(express.json());

const items = [
  { name: 'water', perPerson: 4, unit: 'litres' },
  { name: 'torch', perPerson: 2, unit: 'pieces' },
  { name: 'canned food', perPerson: 4, unit: 'cans' },
  { name: 'blanket', perPerson: 1, unit: 'pieces' },
  { name: 'whistle', perPerson: 2, unit: 'pieces' },
];
app.get('/health', (req, res) => 
    {res.json({ status: 'ok', studentId: '20232022055' });
});

app.get('/items', (req, res) => {
  res.json(items);
});

app.post('/check', (req, res) => {
  const people = req.body?.people;
  const bag = req.body?.bag;

  if (!Number.isInteger(people) || people < 1 || !bag) {
    return res.status(400).json({ error: 'people and bag are required' });
  }

    const missing = [];
  let total = 0;

  for (const item of items) {
    const needed = item.perPerson * people;
    const have = Number(bag[item.name]) || 0;
    total += Math.min(have / needed, 1);

    if (have < needed) {
      missing.push({ name: item.name, needed, have });
    }
  }

  const score = Math.round((total / items.length) * 100);
  res.json({ score, missing });

  
});

app.get('/metrics', async (req, res) => {
  res.set('Content-Type', client.register.contentType);
  res.send(await client.register.metrics());
});
if (require.main === module) {
  app.listen(8080, () => console.log('running'));
}

module.exports = app;