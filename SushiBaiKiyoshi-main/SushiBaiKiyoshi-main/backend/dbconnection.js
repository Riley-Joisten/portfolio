require("dotenv").config();
const { Pool } = require("pg");
const logger = require('./utils/debug-logger');

// Using standard DATABASE_URL typically provided by Supabase
const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
    ssl: { rejectUnauthorized: false }
});
pool.connect()
    .then(() => console.log("✅ Connected to PostgreSQL database"))
    .catch((err) => console.error("❌ Database connection failed:", err));

const db = {
    query: async (text, params) => {
        if (!text) return [[], []];

        // Replace ? with $1, $2, $3...
        let placeholderIndex = 1;
        let pgText = text.replace(/\?/g, () => `$${placeholderIndex++}`);

        // Automatically append RETURNING * for tracking insertId
        if (/^\s*INSERT\s+INTO/i.test(pgText) && !/RETURNING/i.test(pgText)) {
            pgText = pgText.replace(/;?\s*$/, ' RETURNING *;');
        }

        try {
            const result = await pool.query(pgText, params || []);
            
            // For INSERT queries mapped from MySQL, we append RETURNING metadata
            let results = result.rows || [];

            // MySQL mysql2 module returns an array [rows, fields]
            // We simulate it. Also for INSERTs, we check if rows came back
            // and attach `insertId` to the array or object to mimic mysql2 `.insertId`.
            if (result.command === 'INSERT' && result.rows && result.rows.length > 0) {
                // Return rows and also set an insertId property on the results object.
                // Assuming the primary key ID is intuitively the first column returned
                const firstRow = result.rows[0];
                const firstKey = Object.keys(firstRow)[0];
                
                // Add properties that mysql2 naturally returned
                results.insertId = firstRow[firstKey];
                results.affectedRows = result.rowCount;
            } else if (['UPDATE', 'DELETE'].includes(result.command)) {
                results.affectedRows = result.rowCount;
            }

            return [results, result.fields];
        } catch (error) {
            console.error("SQL Error in wrapper:", error);
            throw error;
        }
    },
    execute: async (text, params) => {
        return await db.query(text, params);
    }
};

module.exports = db;
