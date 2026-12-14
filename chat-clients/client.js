
import net from 'node:net';
import process from 'node:process';
import dotenv from 'dotenv';
import { writeFile } from 'node:fs';

if (!process.env.HOST_IP || !net.isIP(process.env.HOST_IP)) {
  process.stdout.write('Type your HOST IP: ');
}

process.stdin.once('data', (hostIp) => {
  const ip = hostIp.toString().trim();

  // Save IP inside .env
  writeFile('./.env', `HOST_IP=${ip}`, (err) => {
    if (err) {
      console.log('File Error:', err.message);
      return;
    }

    // Load updated .env file
    dotenv.config({ override: true });

    // Get HOST_IP from .env
    const socket = net.createConnection({
      host: process.env.HOST_IP,
      port: 4000,
    });

    socket.on('connect', () => {
      console.log('Connected to server:', process.env.HOST_IP);
      process.stdout.write('Type your message: ');

      process.stdin.on('data', (input) => {
        socket.write(input);
        process.stdout.write('Type your message: ');
      });
    });

    socket.on('data', (chunk) => {
      console.log('\nServer:', chunk.toString());
      process.stdout.write('Type your message: ');
    });

    socket.on('error', (err) => {
      console.log('Client Error:', err.message);
    });

    socket.on('close', () => {
      console.log('Connection closed');
      process.stdin.pause();
    });
  });
});

