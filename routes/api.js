const express = require("express");
const router = express.Router();
const penulisController = require("../controllers/penulisController");
const komikController = require("../controllers/komikController");
const genreController = require("../controllers/genreController");
const authMiddleware = require("../middleware/authMiddleware");
const uploadmiddleware = require("../middleware/uploadMiddleware");

router.post("/register", penulisController.register);
router.post("/login", penulisController.login);

router.get("/genre", authMiddleware, genreController.getGenres);
router.post("/genre", authMiddleware, genreController.createGenre);
router.put("/genre/:id", authMiddleware, genreController.updateGenre);
router.delete("/genre/:id", authMiddleware, genreController.deleteGenre);

router.get("/komik", authMiddleware, komikController.getAllKomik);
router.post("/komik", authMiddleware, uploadmiddleware.single("gambar"), komikController.createKomik);
router.put("/komik/:id", authMiddleware, uploadmiddleware.single("gambar"), komikController.updateKomik);
router.delete("/komik/:id", authMiddleware, komikController.deleteKomik);

module.exports = router;