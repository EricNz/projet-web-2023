const pg = require('pg');
const pool = new pg.Pool({
    user:"postgres",
    host: 'localhost',
    database: 'webproject', // DB à créer
    password: 'eric2001', // Modifier mdp
    port: 5432
});

pool.connect();

module.exports = pool;

