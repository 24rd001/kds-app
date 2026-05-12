const express = require('express');
const { WebSocketServer } = require('ws');
const path = require('path');

const app = express();
app.use(express.static(path.join(__dirname, 'public')));

const server = app.listen(3000, () => {
  console.log('サーバー起動中 → http://localhost:3000');
});

const wss = new WebSocketServer({ server });
const clients = new Set();

wss.on('connection', (ws) => {
  clients.add(ws);
  console.log('接続しました。接続数:', clients.size);

  ws.on('message', (data) => {
    // 受け取ったメッセージを全員に転送する
    clients.forEach((client) => {
      if (client.readyState === 1) {
        client.send(data.toString());
      }
    });
  });

  ws.on('close', () => {
    clients.delete(ws);
    console.log('切断しました。接続数:', clients.size);
  });
});