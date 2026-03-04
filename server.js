const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

// Serve static files from the cloned directory
app.use(express.static(path.join(__dirname, 'trappedmc.com')));

// For any other route, serve index.html (SPA Fallback)
app.get(/(.*)/, (req, res) => {
    res.sendFile(path.join(__dirname, 'trappedmc.com', 'index.html'));
});

app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
    console.log('Serving SPA offline mode with fallback to index.html');
});
