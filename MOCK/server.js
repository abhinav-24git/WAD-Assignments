const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;

app.use(cors()); 
app.use(express.static('public')); 

app.get('/api/products', (req, res) => {
    const dataPath = path.join(__dirname, 'products.json');
    
    fs.readFile(dataPath, 'utf8', (err, data) => {
        if (err) {
            console.error("Error reading file:", err);
            return res.status(500).json({ error: "Internal Server Error" });
        }
        res.setHeader('Content-Type', 'application/json');
        res.send(data);
    });
});

app.listen(PORT, () => {
    console.log(`Server is running...`);
    console.log(`http://localhost:${PORT}`);
    console.log(`http://localhost:${PORT}/api/products`);
});
