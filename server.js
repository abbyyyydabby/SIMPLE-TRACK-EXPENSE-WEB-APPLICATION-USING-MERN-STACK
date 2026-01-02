import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import connectDB from "./db/connection.js";
import routes from "./routes/route.js";

const app = express();

// Load env variables
dotenv.config(); // reads server/.env by default

const PORT = process.env.PORT || 5000;

// Middlewares
app.use(cors());
app.use(express.json());

// Routes
app.use("/api", routes);

if (process.env.NODE_ENV == 'production') {
     app.use(express.static(path.join(__dirname, '../client/public')));

     app.get('/', function(req, res){
         res.sendFile('C:\Users\anush\MERN-EXPENSE-TRACKER\client\public\index.html');
     });
    //app.get('/', function (req, res) {
        //res.send('API running');
    //});
}
else {
    app.get('/', function (req, res) {
        res.send('API running');
    });
}

// Start server ONLY after DB connects
const startServer = async () => {
  try {
    await connectDB();

    app.listen(PORT, () => {
      console.log(`🚀 Server running at http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("❌ Failed to start server:", error.message);
    process.exit(1);
  }
};

startServer();
