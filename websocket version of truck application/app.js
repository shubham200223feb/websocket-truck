
require("dotenv").config();
const express = require("express");
const app = express();
const http = require("http").createServer(app);
const { Server } = require("socket.io");
const io = new Server(http);
const path = require("path");
const cookie_parser = require("cookie-parser");
const port = 3000;

// Database + Models
const database = require("./utile/databse");
const truck = require("./moduls/truck");
const transporter = require("./moduls/transport");
const transportdetail = require("./moduls/transportdetail");

// Routes
const useraccount = require("./router/useraccount");
const transporteraccount = require("./router/transporteraccount");
const userdashbord = require("./router/userdashbord");
const transporterdashbord = require("./router/transportdashbord");

// Relations
transporter.hasOne(transportdetail);
transportdetail.belongsTo(transporter);
transporter.hasMany(truck);
truck.belongsTo(transporter);

// Middlewares
app.use(cookie_parser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routers
app.use(transporteraccount);
app.use(useraccount);
app.use(userdashbord);
app.use(transporterdashbord);

// Front page
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "./public/frontpage.html"));
});

// Database sync
(async () => {
  try {
    await database.sync({ alter: true });
    console.log("✅ Database connected successfully");
  } catch (error) {
    console.log("❌ Error while connecting to database", error);
  }
})();
//app.set('io', io); 
app.locals.io = io;
// ================= SOCKET.IO HANDLING =================
io.on("connection", (socket) => {
  console.log("🟢 Client connected:", socket.id);

  // Transporter joins private room
  socket.on("joinTransporter", (transporterId) => {
    console.log(`🚛 Transporter ${transporterId} joined room transporter_${transporterId}`);
    socket.join(`transporter_${transporterId}`);
  });

  // User joins private room
  socket.on("joinUser", (userId) => {
    console.log(`👤 User ${userId} joined room User_${userId}`);
    socket.join(`User_${userId}`);
  });

  // User → Transporter : when user books a truck
  socket.on("newBooking", (bookingData) => {
    console.log("🆕 Booking received:", bookingData);
    io.to(`transporter_${bookingData.transporterId}`).emit("bookingNotification", bookingData);
  });

  // Transporter → User : when transporter allocates a truck
  socket.on("newallocation", (allocationData) => {
    console.log("🚚 New Allocation received from transporter:", allocationData);
    io.to(`User_${allocationData.userId}`).emit("newallocationNotification", allocationData);
  });

  socket.on("disconnect", () => {
    console.log("🔴 Client disconnected:", socket.id);
  });
});




// Start server
http.listen(port, () => {
  console.log(`🚀 Server running at http://localhost:${port}`);
});
