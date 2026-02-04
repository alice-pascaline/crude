const db = require("../../../db");
exports.getAllUsers = (callback) => {
    const sql = "SELECT * FROM users ";
    db.query(sql, callback);
};
exports.getUserById = (id, callback) => {
    const sql = "SELECT * FROM users WHERE id=?";
    db.query(sql, [id], callback);
};
exports.createUser = (user, callback) => {
    const sql = "INSERT INTO users (names,password) VALUES(?,?)";
    db.query(sql, [user.names, user.password], callback);
};

exports.updateUser = (id, user, callback) => {
    const sql = "UPDATE users SET names=?,password=? where id=?";
    db.query(sql, [user.names, user.password, id], callback);
};

exports.deleteUser = (id, callback) => {
    const sql = "DELETE FROM users WHERE id=?";
    db.query(sql, [id], callback);
};