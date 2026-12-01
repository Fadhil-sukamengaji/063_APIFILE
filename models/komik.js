module.exports = (sequelize, DataTypes) => {
    const Komik = sequelize.define('Komik', {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true
        },
        judul: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        sinopsis: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        tahun_terbit: {
            type: DataTypes.INTEGER,
            allowNull: false,
        },
        gambar: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        penulis_id: {
            type: DataTypes.INTEGER,
            allowNull: false,
        },
    },
    {
        tableName: 'komiks',
        timestamps: true
    });

    // Ubah 'komik' menjadi 'Komik' di baris ini
    Komik.associate = (models) => {
        Komik.belongsTo(models.Penulis, {
            foreignKey: "penulis_id",
            as: "penulis"
        });
        Komik.belongsToMany(models.Genre, {
            through: "Komik_genre",
            foreignKey: "komik_id",
            otherKey: "genre_id",
            as: "genres"
        });
    };

    return Komik;
};