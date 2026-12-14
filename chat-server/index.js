
import net from 'node:net';
import process from 'node:process';

let clientList = [];

const server = net.createServer((socket) => {

  clientList.push(socket);

  const clientId = clientList.length;

  console.log(`Connected Client ${clientId}: ${socket.remoteAddress}`);
  console.log('Total clients:', clientList.length);

  // Receive data from client
  socket.on('data', (chunk) => {
    console.log('Client:', chunk.toString());
    process.stdout.write('Type your message: ');
  });

  // Client disconnected
  socket.on('close', () => {
    clientList = clientList.filter((client) => client !== socket);

    console.log('Client disconnected');
    console.log('Total clients:', clientList.length);
  });

  // Error handling
  socket.on('error', (err) => {
    console.log('Socket Error:', err.message);
  });
});

// Send terminal input to clients
process.stdin.on('data', (input) => {

  const inputStr = input.toString().trim();

  const [clientId, ...messageParts] = inputStr.split(' ');

  const message = messageParts.join(' ');

  if (Number.isInteger(Number(clientId)) && message) {

    const clientIndex = Number(clientId) - 1;

    if (clientList[clientIndex]) {
      clientList[clientIndex].write(message);
    } else {
      console.log('Client not found');
    }

  } else {

    clientList.forEach((socket) => {
      socket.write(inputStr);
    });

  }
});

// Start server
server.listen(4000, '0.0.0.0', () => {
  console.log('Server is running on port 4000');
});
