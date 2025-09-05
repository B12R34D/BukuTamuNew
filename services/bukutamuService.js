const pool = require('../config/database');

async function getBukuTamu() {
    const connection = await pool.getConnection();
    try {
        const [rows] = await connection.query('SELECT * FROM bukutamu');
        return rows;
    } finally {
        connection.release();
    }
}

async function createBukuTamu(bukutamu) {
    const connection = await pool.getConnection();
    console.log(bukutamu)
    try {
        const [rows] = await connection.query(
            'INSERT INTO bukutamu (name, identification_number, vehicle_number, phone, institution, purpose, meeting_with, date, time_in, time_out) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
            [bukutamu.name, bukutamu.identification_number, bukutamu.vehicle_number, bukutamu.phone, bukutamu.institution, bukutamu.purpose, bukutamu.meeting_with, bukutamu.date, bukutamu.time_in, bukutamu.time_out]
        );
        return rows.insertId;
    } finally {
        connection.release();
    }
}

async function getBukuTamuById(bukutamuId) {
    const connection = await pool.getConnection();
    try {
        const [rows] = await connection.query('SELECT * FROM bukutamu WHERE bukutamu_id = ?', [bukutamuId]);
        return rows[0];
    } finally {
        connection.release();
    }
}

async function updateBukuTamuById(bukutamuId, updatedBukuTamu) {
    const connection = await pool.getConnection();
    try {
        await connection.query(
            'UPDATE bukutamu SET name = ?, identification_number = ?, vehicle_number = ?, phone = ?, institution = ?, purpose = ?, meeting_with = ?, date = ?, time_in = ?, time_out = ? WHERE bukutamu_id = ?',
            [updatedBukuTamu.name, updatedBukuTamu.identification_number, updatedBukuTamu.vehicle_number, updatedBukuTamu.phone, updatedBukuTamu.institution, updatedBukuTamu.purpose, updatedBukuTamu.meeting_with, updatedBukuTamu.date, updatedBukuTamu.time_in, updatedBukuTamu.time_out, bukutamuId]
        );
        return true;
    } finally {
        connection.release();
    }
}


async function deleteBukuTamuById(bukutamuId) {
    const connection = await pool.getConnection();
    try {
        await connection.query('DELETE FROM bukutamu WHERE bukutamu_id = ?', [bukutamuId]);
        return true;
    } finally {
        connection.release();
    }
}

module.exports = {
    getBukuTamu,
    createBukuTamu,
    getBukuTamuById,
    updateBukuTamuById,
    deleteBukuTamuById,
};
