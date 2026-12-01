const db  = require('../models');

async function connectDB() {
    try {
        await db.sequelize.authenticate();
        console.log('Database Connection successfully.');

        await db.sequelize.sync({alter: true});
        console.log("Database syncrhronized successfully")
    } catch (error) {
        console.error('Database connection failed:', error);
        process.exit(1);
    }
}

module.exports = connectDatabase;