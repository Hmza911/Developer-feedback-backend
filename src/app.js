// 1. Imports
const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const feedbackRoutes = require("./routes/feedbackRoutes"); 

// 2. Create Express app
const app = express();
dotenv.config();

// 3. Middleware
app.use(cors());          // allow frontend calls
app.use(express.json());  // parse JSON body

// 4. Port/Host from .env
const PORT = process.env.PORT || 8089;
const HOST = process.env.HOST || "localhost";

// 5. Test route
app.get("/", (req, res) => {
  res.send("Hello World");
});

// 6. Feedback routes
app.use("/feedback", feedbackRoutes); // all feedback endpoints

// 7. Start server
app.listen(PORT, () => {
  console.log(`Server is running on http://${HOST}:${PORT}`);
});
