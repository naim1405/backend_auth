import config from './config';
import app from './app';
import { createServer } from 'node:http';
import { Server } from 'socket.io';

const server = createServer(app);

server.listen(config.port, () => {
    console.log(`Server is running on http://localhost:${config.port}`);
});
