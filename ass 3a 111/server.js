const http = require('http');
const fs = require('fs');
const path = require('path');
const PORT = 1800;

http.createServer((req, res) => {
    // Default -> index.html
    let filePath = req.url === "/" ? "index.html" : req.url;
    
    // In case req.url has a leading slash, path.join won't drop __dirname 
    // but just to be safe:
    if (filePath.startsWith('/') && filePath !== '/') {
        filePath = filePath.substring(1);
    }
    
    filePath = path.join(__dirname, filePath);
    
    // Check file exists
    if (!fs.existsSync(filePath)) {
        res.statusCode = 404;
        res.end("File not found");
        return;
    }
    
    // Read and send file
    fs.readFile(filePath, (err, data) => {
        if (err) {
            res.statusCode = 500;
            res.end("Server error");
            return;
        }

        // Add basic content types for CSS to load correctly
        let extname = path.extname(filePath);
        let contentType = 'text/html';
        switch (extname) {
            case '.js':
                contentType = 'text/javascript';
                break;
            case '.css':
                contentType = 'text/css';
                break;
            case '.json':
                contentType = 'application/json';
                break;
            case '.png':
                contentType = 'image/png';
                break;      
            case '.jpg':
            case '.jpeg':
                contentType = 'image/jpg';
                break;
        }
        res.setHeader('Content-Type', contentType);
        res.end(data);
    });
}).listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
