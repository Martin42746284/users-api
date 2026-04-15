const db =  require ('../config/db');

const getAllUsers = async () => {
    const res = await db.query('SELECT * FROM users');
    return res.rows;
}

const getUserById = async (id) => {
    const res = await db.query('SELECT * FROM users WHERE id = $1', [id]);
    return res.rows[0];
}

const createUser = async (name, email, age) => {
    const res = await db.query('INSERT INTO users (name, email, age) VALUES ($1, $2, $3) RETURNING *', [name, email, age]);
    return res.rows[0];
}

const updateUser = async (id, name, email, age) => {
    const res = await db.query('UPDATE users SET name = $1, email = $2, age = $3 WHERE id = $4 RETURNING *', [name, email, age, id]);
    return res.rows[0];
}

const deleteUser = async (id) => {
    await db.query('DELETE FROM users WHERE id = $1', [id]);
}

module.exports = {
    getAllUsers,
    getUserById,
    createUser,
    updateUser,
    deleteUser
};