const express = require('express');
const app = express();
app.use(express.json());

const items = [
  { name: 'water', perPerson: 4, unit: 'litres' },
  { name: 'torch', perPerson: 2, unit: 'pieces' },
  { name: 'cannedfood', perPerson: 4, unit: 'cans' },
  { name: 'blanket', perPerson: 1, unit: 'pieces' },
  { name: 'whistle', perPerson: 2, unit: 'pieces' },
];
app.get('/health', (req, res) => 
    {res.json({ status: 'ok', studentId: '20232022055' });
});

app.get('/items', (req, res) => {
  res.json(items);
});

app.listen(8080, () => console.log('running'));