module.exports.saveRedirectUrl = (req, res, next) => {
    if (req.session.redirectUrl) {
        res.locals.redirectUrl = req.session.redirectUrl;
    }
    next();
}
module.exports.validateLogin=(req, res, next)=> {

    const { username, password } = req.body;

    if (!username || !password) {
        req.flash("error", "Username and password are required!");
        return res.redirect("/dashboard");
    }

    next();
}