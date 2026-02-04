const user = require("./middlewares/models/userModel");
// READ
exports.getUsers = (req, res) => {
    user.getAllUsers((err, users) => {
        if (err) return res.status(500).send("database error");
        res.render("read", { users });
    });
};

// SHOW CREATE FORM
exports.showCreateForm = (req, res) => {
    res.render("create");
};

// CREATE USER
exports.createUser = (req, res) => {
    user.createUser(req.body, (err) => {
        if (err) return res.status(500).send("failed to create user");
        res.redirect("/");
    });
};

exports.showEditForm = (req, res) => {
    user.getUserById(req.params.id, (err, result) => {
        if (err) return res.status(500).send("failed to load user");
        if (!result || result.length === 0) return res.status(404).send("User not found");
        res.render("update", { user: result[0] });
    });
};

// UPDATE USER
exports.updateUser = (req, res) => {
    user.updateUser(req.params.id, req.body, (err) => {
        if (err) return res.status(500).send("update failed");
        res.redirect("/");
    });
};

// DELETE USER
exports.deleteUser = (req, res) => {
    user.deleteUser(req.params.id, (err) => {
        if (err) return res.status(500).send("delete failed");
        res.redirect("/");
    });
};
