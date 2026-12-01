const db = require('../models');
const Komik = db.Komik;
const Penulis = db.Penulis;
const Genre = db.Genre;

async function getAllKomik(req, res) {
    try {
        const komiks = await Komik.findAll({
            include: [
                {
                    model: Penulis,
                    as: 'penulis',
                    attributes: ['id', 'nama', 'email']
                },
                {
                    model: Genre,
                    as: 'genres',
                    through: { attributes: [] }
                }
            ]
        });
        return res.status(200).json(komiks);
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
}

async function create(req, res) {
    try {
        const { judul, sinopsis, tahun_terbit, penulis_id, genre_ids } = req.body;
        
        const penulisData = await Penulis.findByPk(penulis_id);
        if (!penulisData) {
            return res.status(404).json({ message: 'Penulis tidak ditemukan.' });
        }

        const gambar = req.file ? req.file.filename : null;
        const newKomik = await Komik.create({
            judul,
            sinopsis,
            tahun_terbit,
            penulis_id,
            gambar
        });

        if (genre_ids) {
            const parsedGenres = Array.isArray(genre_ids) ? genre_ids : JSON.parse(genre_ids);
            const genres = await Genre.findAll({
                where: {
                    id: parsedGenres
                }
            });
            await newKomik.setGenres(genres);
        }

        const result = await Komik.findByPk(newKomik.id, {
            include: [
                {
                    model: Penulis,
                    as: 'penulis',
                    attributes: ['id', 'nama', 'email']
                },
                {
                    model: Genre,
                    as: 'genres',
                    through: { attributes: [] }
                }
            ]
        });

        return res.status(201).json({
            message: 'Komik berhasil ditambahkan.',
            data: result
        });
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
}

async function update(req, res) {
    try {
        const { id } = req.params;
        const { judul, sinopsis, tahun_terbit, penulis_id, genre_ids } = req.body;

        const existingKomik = await Komik.findByPk(id);
        if (!existingKomik) {
            return res.status(404).json({ message: 'Komik tidak ditemukan.' });
        }

        const updatedData = {
            judul,
            sinopsis,
            tahun_terbit,
            penulis_id
        };

        if (req.file) {
            updatedData.gambar = req.file.filename;
        }

        await existingKomik.update(updatedData);

        if (genre_ids) {
            const parsedGenres = Array.isArray(genre_ids) ? genre_ids : JSON.parse(genre_ids);
            const genres = await Genre.findAll({
                where: {
                    id: parsedGenres
                }
            });
            await existingKomik.setGenres(genres);
        }

        const result = await Komik.findByPk(existingKomik.id, {
            include: [
                {
                    model: Penulis,
                    as: 'penulis',
                    attributes: ['id', 'nama', 'email']
                },
                {
                    model: Genre,
                    as: 'genres',
                    through: { attributes: [] }
                }
            ]
        });

        return res.status(200).json({
            message: 'Komik berhasil diperbarui.',
            data: result
        });
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
}

async function remove(req, res) {
    try {
        const { id } = req.params;
        const existingKomik = await Komik.findByPk(id);
        if (!existingKomik) {
            return res.status(404).json({ message: 'Komik tidak ditemukan.' });
        }

        await existingKomik.destroy();
        return res.status(200).json({ message: 'Komik berhasil dihapus.' });
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
}

module.exports = {
    getAllKomik,
    create,
    update,
    remove
};