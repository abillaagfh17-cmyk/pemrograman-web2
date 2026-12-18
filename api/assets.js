const { neon } = require('@neondatabase/serverless');

module.exports = async function handler(req, res) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return res.status(405).json({ error: 'Metode tidak diizinkan.' });
  }

  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    return res.status(503).json({ error: 'Database belum dikonfigurasi.' });
  }

  try {
    const sql = neon(connectionString);
    const rows = await sql`
      SELECT
        code,
        nup,
        name,
        spec,
        category,
        brand,
        location,
        pic,
        acquired::text AS acquired,
        acquisition_value AS value,
        asset_condition AS "condition",
        status,
        source,
        serial
      FROM assets
      ORDER BY code
    `;

    return res.status(200).json(rows.map(asset => ({
      ...asset,
      value: Number(asset.value)
    })));
  } catch (error) {
    console.error('Gagal membaca data aset dari database:', error);
    return res.status(500).json({ error: 'Data aset gagal dibaca dari database.' });
  }
};
