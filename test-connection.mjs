import mysql from 'mysql2/promise';

const config = {
  host: '127.0.0.1',
  user: 'root',
  password: '',
  database: 'dse_backend',
  port: 3306,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
};

console.log('Attempting to connect with config:', config);

(async () => {
  try {
    const pool = mysql.createPool(config);
    const connection = await pool.getConnection();
    console.log('✓ DB connection successful!');
    
    // Test a simple query
    const [rows] = await connection.query('SELECT 1 as test');
    console.log('✓ Test query successful:', rows);
    
    connection.release();
    await pool.end();
  } catch (err) {
    console.error('✗ DB connection FAILED');
    console.error('Error Code:', err.code);
    console.error('Error Message:', err.message);
    console.error('Full Error:', err);
    process.exit(1);
  }
})();
