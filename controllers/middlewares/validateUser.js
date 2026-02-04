module.exports = (req, res, next) => {
    const { names, password } = req.body;

    if (!names || names.trim().length < 3) {
        return res.status(400).send("Name must be at least 3 characters long");
    }

    const passRegex = /^[ a-zA-Z]{4,}$/;
    if (!password || !passRegex.test(password)) {
        return res
            .status(400)
            .send("Password must be at least 4 letters (A–Z only) AND no space");
    }

    next();
    
};
