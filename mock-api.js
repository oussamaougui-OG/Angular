// Remplaçant minimal du backend Spring Boot (même API, même CORS) : node mock-api.js
const http = require('node:http');
let nextId = 4;
let products = [
  { id: 1, name: 'Ordinateur portable', description: '15 pouces, 16 Go de RAM', price: 7499, quantity: 12 },
  { id: 2, name: 'Souris sans fil', description: 'Bluetooth, rechargeable', price: 189.9, quantity: 45 },
  { id: 3, name: 'Imprimante laser', description: 'Noir et blanc, recto verso', price: 1650, quantity: 0 },
];
http.createServer(async (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', 'http://localhost:4200');
  res.setHeader('Access-Control-Allow-Methods', 'GET,POST,PUT,DELETE');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  const send = (code, body) => {
    res.writeHead(code, { 'Content-Type': 'application/json' });
    res.end(body === undefined ? undefined : JSON.stringify(body));
  };
  if (req.method === 'OPTIONS') return send(204); // requête preflight CORS
  const match = req.url.match(/^\/api\/products(?:\/(\d+))?$/);
  if (!match) return send(404);
  const id = match[1] && Number(match[1]);
  let raw = '';
  for await (const chunk of req) raw += chunk;
  if (!id) {
    if (req.method === 'GET') return send(200, products);
    if (req.method === 'POST') {
      const p = { ...JSON.parse(raw), id: nextId++ };
      products.push(p);
      return send(201, p);
    }
    return send(405);
  }
  const i = products.findIndex((p) => p.id === id);
  if (i < 0) return send(404);
  if (req.method === 'GET') return send(200, products[i]);
  if (req.method === 'PUT') return send(200, (products[i] = { ...JSON.parse(raw), id }));
  if (req.method === 'DELETE') { products.splice(i, 1); return send(204); }
  send(405);
}).listen(8083, () => console.log('API de test : http://localhost:8083/api/products'));
