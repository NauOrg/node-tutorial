const express = require("express");
const http = require("http");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);
const io = new Server(server);

// store connected users
// key = socketId
// value = username
const users = {};

app.use(express.static(__dirname));

io.on("connection", (socket) => {

  console.log("User connected:", socket.id);

  // ------------------------------------------------
  // REGISTER USER
  // ------------------------------------------------
  socket.on("register", (username) => {

    users[socket.id] = username;

    socket.join(socket.id);   // private room (optional as Socket.IO automatically puts the socket into a room with its own id) 

    console.log(username + " joined");

    io.emit("onlineUsers", users);

  });

  // ------------------------------------------------
  // GENERAL MESSAGE
  // ------------------------------------------------
  socket.on("generalMessage", (message) => {

    io.emit("generalMessage", {
      user: users[socket.id],
      text: message
    });

  });

  // ------------------------------------------------
  // JOIN ROOM
  // ------------------------------------------------
  socket.on("joinRoom", (room) => {

    socket.join(room);

    io.to(room).emit("roomMessage", {
      user: "System",
      text: users[socket.id] + " joined " + room
    });

  });

  // ------------------------------------------------
  // ROOM MESSAGE
  // ------------------------------------------------
  socket.on("roomMessage", ({ room, message }) => {

    io.to(room).emit("roomMessage", {
      user: users[socket.id],
      text: message
    });

  });

  // ------------------------------------------------
  // PRIVATE MESSAGE
  // ------------------------------------------------
  socket.on("privateMessage", ({ targetId, message }) => {

    io.to(targetId).emit("privateMessage", {
      from: users[socket.id],
      text: message
    });

  });

  // ------------------------------------------------
  // TYPING INDICATOR
  // ------------------------------------------------
  socket.on("typing", ({ type, room }) => {

    // GENERAL CHAT (GLOBAL)
    if(type === "general"){

      socket.broadcast.emit("typing", {
        user: users[socket.id],
        type: "general"
      });

    }

    // ROOM CHAT
    if(type === "room"){

      socket.to(room).emit("typing", {
        user: users[socket.id],
        type: "room"
      });

    }

  });

  // ------------------------------------------------
  // STOP TYPING
  // ------------------------------------------------
  socket.on("stopTyping", ({ type, room }) => {

    if(type === "general"){

      socket.broadcast.emit("stopTyping", {
        type: "general"
      });

    }

    if(type === "room"){

      socket.to(room).emit("stopTyping", {
        type: "room"
      });

    }

  });

  // ------------------------------------------------
  // DISCONNECT
  // ------------------------------------------------
  socket.on("disconnect", () => {

    console.log("User disconnected:", socket.id);

    delete users[socket.id];

    // update online users
    io.emit("onlineUsers", users);

  });

});

server.listen(3000, () => {
  console.log("Server running on port 3000");
});