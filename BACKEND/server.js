const WebSocket = require('ws');
const http = require('http');
const { Server } = require('socket.io');

const server = http.createServer();
const io = new Server(server, { cors:{origin:'*'} });

io.on('connection', () => console.log('Client connected'));

const ws = new WebSocket('wss://stream.binance.com:9443/ws/btcusdt@trade');

ws.on('message', msg => {
  const t = JSON.parse(msg);

  const price = Number(t.p);
  const qty = Number(t.q);
  const value = price * qty;

  io.emit('price', {
    time: t.T,
    price
  });

  if (value >= 500000) {
    io.emit('whale', {
      p: t.p,
      q: t.q
    });
  }
});

server.listen(3000, () =>
  console.log('Server running on 3000')
);
