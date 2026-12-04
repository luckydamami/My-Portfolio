import "dotenv/config";
import app from "./app.js";
import connectDB from "./config/db.js";

const startServer = async () => {
  try {
    // Connect MongoDB
    await connectDB();

    // Start Express Server
    const PORT = process.env.PORT || 5000;

    app.listen(PORT, () => {
      console.log(`Server running on port http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("Server startup failed:", error.message);
    process.exit(1);
  }
};

startServer();
