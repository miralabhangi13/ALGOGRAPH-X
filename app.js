if (process.env.NODE_ENV !== "production") {
    require("dotenv").config();
}

const express = require("express");
const app = express();

const passport = require("passport");
const LocalStrategy = require("passport-local").Strategy;

const engine = require("ejs-mate");
const path = require("path");
const mongoose = require("mongoose");

const session = require("express-session");
const MongoStore = require("connect-mongo").default;

const flash = require("connect-flash");

const userRoutes = require("./backend/routes/user");
const User = require("./backend/models/user");
const algorithms = require("./backend/algorithms/algo");

const port = 1313;
const MD_URL = process.env.MD_URL;


/* VIEW ENGINE */

app.engine("ejs", engine);
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "backend/views"));


/* MIDDLEWARE */

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));
app.use(express.static('public'));

/* DATABASE */

async function main() {
    await mongoose.connect(MD_URL);
}

main()
.then(() => console.log("Connected to DB"))
.catch(err => console.log(err));


/* SESSION STORE */

const store = MongoStore.create({
  mongoUrl: MD_URL,
  crypto: {
    secret: process.env.SECRET
  },
  touchAfter: 24 * 3600
});

const sessionOptions = {
  store,
  secret: process.env.SECRET,
  resave: false,
  saveUninitialized: false,
  cookie: {
    maxAge: 7 * 24 * 60 * 60 * 1000,
    httpOnly: true
  }
};

app.use(session(sessionOptions));
app.use(flash());


/* PASSPORT */

app.use(passport.initialize());
app.use(passport.session());

passport.use(new LocalStrategy(User.authenticate()));

passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());


/* GLOBAL VARIABLES FOR EJS */

app.use((req, res, next) => {
  res.locals.success = req.flash("success");
  res.locals.error = req.flash("error");
  res.locals.currUser = req.user;
  next();
});


/* ROUTES */

app.get("/", (req, res) => {
  res.redirect("/dashboard");
});

app.use("/", userRoutes);


app.get("/dashboard", (req, res) => {

    const randomAlgo =
        algorithms[Math.floor(Math.random() * algorithms.length)];

    res.render("dashboard", { algo: randomAlgo });

});


/* SERVER */

app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});