const express = require("express");
const router = express.Router();
const genreController = require("../controllers/genre.controller");
const { validationMiddleware } = require("../middlewares/validationMiddleware");
router.get("/", genreController.getAllGenres);
router.post("/", genreController.createNewGenre);
router.get("/:id", genreController.getGenreByid);
router.put("/:id", validationMiddleware("genre"), genreController.updateGenre);
router.delete(
  "/:id",
  validationMiddleware("genre"),
  genreController.deleteGenre
);

module.exports = router;
