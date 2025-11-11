const Movie = require("../models/Movie");
const Genre = require("../models/Genre");
class MovieController {
  async getAllMovies(req, res, next) {
    try {
      const movies = await Movie.find().populate("genre");
      return res.status(200).json({
        success: true,
        data: movies,
      });
    } catch (error) {
      next(error);
    }
  }
  async getMovieById(req, res, next) {
    try {
      const movie = await Movie.findById(req.params.id).populate("genre");

      if (!movie) {
        return res.status(404).json({ message: "Movie not found" });
      }

      res.status(200).json({
        success: true,
        data: movie,
      });
    } catch (error) {
      throw new Error(`Failed to fetch movie: ${error.message}`);
    }
  }
  async createMovie(req, res, next) {
    try {
      const {
        title,
        director,
        genre,
        releaseYear,
        rating,
        duration,
        description,
        price,
        inStock,
      } = req.body;

      //check genre if exist
      const genreId = await Genre.findById(genre);
      if (!genreId) {
        return res.status(404).json({
          success: false,
          message: "genre not exist",
        });
      }
      const movie = await Movie.create({
        title,
        director,
        genre,
        releaseYear,
        rating,
        duration,
        description,
        price,
        inStock,
      });
      return res.status(201).json({
        success: true,
        data: movie,
      });
    } catch (error) {
      next(error);
    }
  }
  async updateMovie(req, res, next) {
    try {
      const {
        title,
        director,
        genre,
        releaseYear,
        rating,
        duration,
        description,
        price,
        inStock,
      } = req.body;
      const updatedMovie = await Movie.findByIdAndUpdate(
        req.params.id,
        {
          title,
          director,
          genre,
          releaseYear,
          rating,
          duration,
          description,
          price,
          inStock,
        },
        { new: true }
      ).populate("genre");
      return res.status(200).json({
        success: true,
        data: updatedMovie,
      });
    } catch (error) {
      next(error);
    }
  }
  async deleteMovie(req, res, next) {
    try {
      const deletedMovie = await Movie.findByIdAndDelete(
        req.params.id
      ).populate("genre");
      return res.status(200).json({
        success: true,
        data: deletedMovie,
      });
    } catch (error) {
      next(error);
    }
  }
  async getMoviesByGenre(req, res, next) {
    try {
      const { genreId } = req.params;
      const movies = await Movie.find({ genre: genreId }).populate("genre");
      if (movies.length === 0) {
        return res.status(404).json({
          success: false,
          message: "genre id not found",
        });
      }
      return res.status(200).json({
        success: true,
        data: movies,
      });
    } catch (error) {
      next(error);
    }
  }
}
module.exports = new MovieController();
