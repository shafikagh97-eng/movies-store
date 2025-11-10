require("dotenv").config();
const mongoose = require("mongoose");
const express = require("express");
const morgan = require("morgan");
const app = express();
const logger = require("./src/middlewares/logger");

//middlewares
app.use(express.json());
app.use(morgan("dev"));
app.use(logger);
app.use("/api/genres", require("./src/routes/genre.routes"));
app.use("/api/movies", require("./src/routes/movie.routes"));

//not found url
app.use(require("./src/middlewares/notFound"));
//error middleware
app.use(require("./src/middlewares/errorHandler"));
app.use(require("./src/middlewares/validationMiddleware"));

//data base and server connect
mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => {
    console.log("Connected to MongoDB:", process.env.MONGODB_URI);

    const PORT = process.env.PORT || 5000;
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  })
  .catch((err) => console.error(" MongoDB connection error:", err));
