const http = require('http');

// Oru empty array create panrom data-va save panna
let users = []; 

const server = http.createServer((req, res) => {
    // Response JSON format la iruka headers set panrom
    res.setHeader('Content-Type', 'application/json');

    // Handle GET Request (Data va eduka)
    if (req.method === 'GET' && req.url === '/user') {
        res.writeHead(200);
        res.end(JSON.stringify({ 
            message: 'Data give type', 
            usersList: users // Save aana data va anupurom
        }));
    } 
    
    // Handle POST Request (Data va send panni save panna)
    else if (req.method === 'POST' && req.url === '/user') {
        let body = '';
        
        req.on('data', chunk => {
            body += chunk.toString();
        });
        
        req.on('end', () => {
            if (body) {
                const newUserData = JSON.parse(body);
                
                // Nee anupuna data-va namma array-la add panrom
                users.push(newUserData); 
                
                res.writeHead(201); 
                res.end(JSON.stringify({ 
                    message: 'data array stored.', 
                    addedUser: newUserData,
                    totalUsers: users.length
                }));
            } else {
                res.writeHead(400); 
                res.end(JSON.stringify({ message: 'Empty give!' }));
            }
        });
    } 
    
    // Invalid Route
    else {
        res.writeHead(404);
        res.end(JSON.stringify({ message: 'Wrong route' }));
    }
});

// Start the server
const PORT = 3000;
server.listen(PORT, () => {
    console.log(`Server ready  Test on http://localhost:${PORT}`);
});