// server.js
const dotenv = require("dotenv");
const http = require("http");
const { app, initializeApp } = require("./app");

const startServer = async () => {
  try {
    console.log("Initializing the app...");
    await initializeApp();
    console.log("App initialized");

    const server = http.createServer(app);

    const PORT =  process.env.PORT;
    server.listen(PORT, () => {
      console.log(`Server running`);
    });

    process.on("SIGINT", () => {
      console.log("Shutting down gracefully...");
      server.close(() => {
        console.log("Server shut down successfully");
        process.exit(0);
      });
    });
  } catch (error) {
    console.error("Error starting server: ", error);
    process.exit(1);
  }
};

startServer();
