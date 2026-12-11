import net from 'node:net';
import process from 'node:process';

const port = 3000 || 4000;

const socket = net.createServer();

socket.listen(port, '0.0.0.0', () => {
  console.log(`Server is runing on port:${port}`);
});
