const { Pool } = require('pg');

const pool = new Pool({
    user: 'postgres.xwnximgvkzlxnucmvnmw',
    host: 'aws-0-eu-west-1.pooler.supabase.com',
    database: 'postgres',
    password: 'ShipBroker@2026#DB',
    port: 5432,
    ssl: {
        rejectUnauthorized: false
    }
});

module.exports = pool;