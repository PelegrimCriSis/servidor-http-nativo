const http = require('node:http');
const porta = 3000;

const server = http.createServer((req, res) => {
 console.log(`Requisição recebida: ${req.method} ${req.url}`);
 console.log(`A Data e Hora de agora são exatamente ${new Date().toISOString()}`)
 res.statusCode = 201;
 res.setHeader('Content-Type', 'application/json; charset=utf-8');
 res.end(JSON.stringify({ status: "ok" }));
});

server.listen(porta, () => {
 console.log(`Servidor escutando em
http://localhost:${porta}`);
});