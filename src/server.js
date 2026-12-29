const express = require('express');
const app = express();
app.use(express.json());

app.get('/health', (req, res) => 
    {res.json({ status: 'ok', studentId: '20232022055' });
});

app.listen(8080, () => console.log('running'));