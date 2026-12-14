
import net from 'node:net';
import process from 'node:process';

const socket = net.createConnection({
  host: '127.0.0.1',
  port: 4000,
});

socket.on('connect', () => {
  console.log('Connected to server');

  process.stdout.write('Enter message: ');
});

process.stdin.on('data', (data) => {
  socket.write(data);
});

socket.on('data', (chunk) => {
  console.log('Server:', chunk.toString());
});

socket.on('end', () => {
  console.log('Server disconnected');
  process.exit();
});

socket.on('error', (err) => {
  console.log('Connection error:', err.message);
});
