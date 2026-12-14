
import net from 'node:net';
import process from 'node:process';

const socket = net.createConnection({
  host: '0.0.0.0',
  port: 4000,
});

// Connection established
socket.on('connect', () => {
  console.log('Connected to server');

  process.stdout.write('Type your message: ');

  // Read terminal input
  process.stdin.on('data', (input) => {
    socket.write(input);
    process.stdout.write('Type your message: ');
  });
});

// Receive server response
socket.on('data', (chunk) => {
  console.log('\nServer:', chunk.toString());
  process.stdout.write('Type your message: ');
});

// Error handling
socket.on('error', (err) => {
  console.log('Client Error:', err.message);
});

// Connection closed
socket.on('close', () => {
  console.log('Connection closed');
  process.stdin.pause();
});
