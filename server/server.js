const { Server } = require("socket.io");
const server = new Server(3000, {
  cors: {
    origin: "*",
  }
});

let users = [];

server.on('connection', (socket) => {
    socket.on('login', (nick) => {
        users.push({ nick: nick, socketId: socket.id });
        socket.emit('loggedIn');
        server.emit('users', users.map(u => u.nick));
        socket.broadcast.emit('message', `${nick} has joined the chat!`);
    });

    socket.on('message', (message) => {
        const user = users.find(u => u.socketId === socket.id);
        const nick = user ? user.nick : 'Anonymous';
        server.emit('message', `${nick}: ${message}`);
    });

    socket.on('disconnect', () => {
        const user = users.find(u => u.socketId === socket.id);
        if (user) {
            socket.broadcast.emit('message', `${user.nick} has left the chat!`);
            users = users.filter(u => u.socketId !== socket.id);
            server.emit('users', users.map(u => u.nick));
        }
    });
});