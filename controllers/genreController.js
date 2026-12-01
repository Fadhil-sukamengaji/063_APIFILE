const db = require('../models');
const Genre = db.Genre;
const Komik = db.Komik;

async function getAllGenres(req, res) {
    try {
        const genres = await Genre.findAll();
        return res.status(200).json(genres);
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
}

async function createGenre(req, res) {
    try {
        const { name, description } = req.body;
        if (!name || !description) {
            return res.status(400).json({
                message: 'Nama dan deskripsi genre wajib diisi.'
            });
        }

        const existingGenre = await Genre.findOne({ where: { name } });
        if (existingGenre) {
            return res.status(400).json({
                message: 'Genre sudah ada.'
            });
        }

        const genre = await Genre.create({
            name,
            description
        });

        return res.status(201).json({
            message: 'Genre berhasil ditambahkan.',
            data: genre
        });
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
}

async function update(req, res) {
    try {
        const { id } = req.params;
        const { name, description } = req.body;

        const genre = await Genre.findByPk(id);
        if (!genre) {
            return res.status(404).json({ message: 'Genre tidak ditemukan.' });
        }

        await genre.update({ name, description });
        return res.status(200).json({
            message: 'Genre berhasil diperbarui.',
            data: genre
        });
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
}

async function remove(req, res) {
    try {
        const { id } = req.params;
        const genre = await Genre.findByPk(id, {
            include: [{ model: Komik, as: 'komiks' }]
        });
        if (!genre) {
            return res.status(404).json({ message: 'Genre tidak ditemukan.' });
        }
        if (genre.komiks && genre.komiks.length > 0) {
            return res.status(400).json({ message: 'Genre tidak dapat dihapus karena masih digunakan oleh komik.' });
        }
        await genre.destroy();
        return res.status(200).json({ message: 'Genre berhasil dihapus.' });
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
}

module.exports = {
    getAllGenres,
    createGenre,
    update,
    remove
};