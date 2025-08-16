const express = require('express');
const path = require('path');
const os = require('os');
const app = express();
const port = 3000;

const appName = process.env.APP_NAME;
const hostname = os.hostname();

app.use('/images', express.static(path.join(__dirname, 'images')));

app.get('/api/info', (req, res) => {
    res.json({ appName, hostname });
});

app.use('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
    console.log(`Request served by ${appName} (${hostname})`);
});

app.listen(port, () => {
    console.log(`${appName} (${hostname}) is listening on port ${port}`);
});
