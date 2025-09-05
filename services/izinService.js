const pool = require('../config/database');

async function getIzin() {
    const connection = await pool.getConnection();
    try {
        const [rows] = await connection.query('SELECT * FROM izin');
        return rows;
    } finally {
        connection.release();
    }
}

async function createIzin(izin) {
    const connection = await pool.getConnection();
    try {
        const [rows] = await connection.query(
            'INSERT INTO izin (name, department, purpose, approved_by, date, time_in, time_out) VALUES (?, ?, ?, ?, ?, ?, ?)',
            [izin.name, izin.department, izin.purpose, izin.approved_by, izin.date, izin.time_in, izin.time_out]
        );
        return rows.insertId;
    } finally {
        connection.release();
    }
}

async function getIzinById(izinId) {
    const connection = await pool.getConnection();
    try {
        const [rows] = await connection.query('SELECT * FROM izin WHERE izin_id = ?', [
            izinId,
        ]);
        return rows[0];
    } finally {
        connection.release();
    }
}

async function updateIzinById(izinId, updatedIzin) {
    const connection = await pool.getConnection();
    try {
        await connection.query(
            'UPDATE izin SET name = ?, department = ?, purpose = ?, approved_by = ?, date = ?, time_in = ?, time_out = ? WHERE izin_id = ?',
            [updatedIzin.name, updatedIzin.department, updatedIzin.purpose, updatedIzin.approved_by, updatedIzin.date, updatedIzin.time_in, updatedIzin.time_out, izinId]
        );
        return true;
    } finally {
        connection.release();
    }
}

async function deleteIzinById(izinId) {
    const connection = await pool.getConnection();
    try {
        await connection.query('DELETE FROM izin WHERE izin_id = ?', [izinId]);
        return true;
    } finally {
        connection.release();
    }
}

module.exports = {
    getIzin,
    createIzin,
    getIzinById,
    updateIzinById,
    deleteIzinById,
};
