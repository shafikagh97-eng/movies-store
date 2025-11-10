const Genre = require("../models/Genre.js");
class genreController {
  async getAllGenres(req, res, next) {
    try {
      const genres = await Genre.find();
      return res.status(200).json({
        success: true,
        data: genres,
      });
    } catch (error) {
      next(error);
    }
  }

  async getGenreByid(req, res, next) {
    try {
      const genre = await Genre.findById(req.params.id);
      if (!genre) {
        return res.status(404).json({
          success: false,
          message: "genre not found",
        });
      }
      res.status(200).json({
        success: true,
        message: genre,
      });
    } catch (error) {
      next(error);
    }
  }
  async createNewGenre(req, res, next) {
    try {
      const { name, description } = req.body;
      const newGenre = await Genre.create({ name, description });
      return res.status(201).json({
        success: true,
        data: newGenre,
      });
    } catch (error) {
      next(error);
    }
  }
  async updateGenre(req, res, next) {
    try {
      const { name, description } = req.body;
      const updatedGenre = await Genre.findOneAndUpdate(
        { _id: req.params.id },
        { name, description },
        { new: true }
      );
      return res.status(200).json({
        success: true,
        data: updatedGenre,
      });
    } catch (erro) {
      next(erro);
    }
  }
  async deleteGenre(req, res, next) {
    try {
      const deletedGenre = await Genre.findByIdAndDelete(req.params.id);
      return res.status(200).json({
        success: true,
        data: deletedGenre,
      });
    } catch (error) {
      next(error);
    }
  }
}
module.exports = new genreController();
