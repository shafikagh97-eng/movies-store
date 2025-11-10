const mongoose = require("mongoose");

const Movie = mongoose.model(
  "Movie",
  new mongoose.Schema(
    {
      title: {
        type: String,
        required: [true, "movie name is requried"],
        unique: true,
      },
      director: {
        type: String,
        required: [true, "director name is requried"],
      },
      genre: [
        {
          type: mongoose.Schema.Types.ObjectId,
          ref: "Genre",
        },
      ],
      releaseYear: {
        type: Number,
        validate: {
          validator: function (releaseYear) {
            const currentYear = new Date().getFullYear();
            return releaseYear >= 1888 && releaseYear <= currentYear;
          },
          message: "Please provide a valid releaseYear ",
        },
      },
      rating: {
        type: Number,
        min: [0, "Rating must be at least 0"],
        max: [10, "Rating cannot exceed 10"],
      },
      duration: {
        type: Number,
        min: [1, "Duration must be positive"],
      },
      description: {
        type: String,
      },
      price: {
        type: Number,
        required: [true, "Price is required"],
      },
      inStock: {
        type: Boolean,
        default: true,
      },
    },
    {
      timestamps: true,
    }
  )
);
module.exports = Movie;
