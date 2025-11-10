const mongoose = require("mongoose");

const Genre = mongoose.model(
  "Genre",
  new mongoose.Schema(
    {
      name: {
        type: String,
        required: [true, "genre name is requried"],
        unique: true,
      },
      description: {
        type: String,
      },
    },
    {
      timestamps: true,
    }
  )
);
module.exports = Genre;
