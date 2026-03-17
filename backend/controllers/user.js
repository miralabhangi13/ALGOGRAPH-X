const User = require("../models/user");
module.exports.newUser = async (req, res, next) => {
    try {
        const { email, username, password } = req.body;

        // 1. Check if the EMAIL already exists
        const existingEmail = await User.findOne({ email: email });
        if (existingEmail) {
            req.flash("error", "You are already our member! Please log in.");
            return res.redirect("/dashboard"); 
        }

        // 2. Check if the USERNAME already exists
        const existingUsername = await User.findOne({ username: username });
        if (existingUsername) {
            req.flash("error", "That username is already taken. Please choose another.");
            return res.redirect("/signup");
        }

        // 3. If both are unique, proceed with registration
        const user = new User({ email, username });
        const registeredUser = await User.register(user, password);
        
        // 4. Log the new user in
        req.login(registeredUser, (err) => {
            if (err) {
                return next(err);
            }
            // Updated the welcome message here!
            req.flash("success", "Welcome to ALGOGRAPH X! You are logged in.");
            res.redirect("/dashboard");
        });

    } catch (e) {
        req.flash("error", e.message);
        res.redirect("/signup");
    }
};
module.exports.login=async(req,res)=>{
    req.flash("success","Glad to see you again!");
    let redirectUrl= "/dashboard";
    res.redirect(redirectUrl);
}