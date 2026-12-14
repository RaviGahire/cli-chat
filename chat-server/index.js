
import net from 'node:net';

const clients = [];

const server = net.createServer((socket) => {

  clients.push(socket);

  console.log('Client connected:', socket.remoteAddress);
  console.log('Total clients:', clients.length);

  // Receive data from client
  socket.on('data', (chunk) => {
    const message = chunk.toString().trim();

    console.log('Client:', message);

    // Send message to all connected clients
    clients.forEach((client) => {
      if (client !== socket) {
        client.write(`Another client: ${message}`);
      }
    });
  });

  // Handle client disconnect
  socket.on('end', () => {
    console.log('Client disconnected');

    const index = clients.indexOf(socket);

    if (index !== -1) {
      clients.splice(index, 1);
    }

    console.log('Total clients:', clients.length);
  });

  // Handle socket errors
  socket.on('error', (err) => {
    console.log('Socket error:', err.message);
  });

});

server.listen(4000, '0.0.0.0', () => {
  console.log('TCP server running on port 4000');
});
