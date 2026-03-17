const express = require("express");
const router =express.Router();
const wrapAsync=require("../utils/wrapasync");
const algo=require("../algorithms/algo.js");
const passport=require("passport");
const userController=require("../controllers/user.js");
const {saveRedirectUrl,validateLogin}=require("../../middleware.js");
const algorithms = require("../algorithms/algo.js");
router.get("/signup",(req,res)=>{
    res.render("singup.ejs");
});
router.post("/signup",wrapAsync(userController.newUser));
router.post("/login",validateLogin,saveRedirectUrl,passport.authenticate("local",{failureRedirect:"/dashboard",failureFlash:true}),userController.login);
router.get("/logout",(req,res)=>{
    req.logout((err)=>{
        if(err){
            next(err);
        }
        req.flash("success","You are logged out!");
        res.redirect("/dashboard");
    })
});
router.get("/algorithms",(req,res)=>{
    res.render("algo.ejs",{algorithms: algo});
})
router.get("/algorithms/:id",(req,res)=>{
   const requestedId = req.params.id;
    const foundAlgorithm = algorithms.find(a => a.id === requestedId);

    if (foundAlgorithm) {
        // Group 1: Graphs & Trees (Uses Cytoscape)
        const graphAlgos = ['bfs', 'dfs', 'dijkstra', 'bellman-ford', 'floyd-warshall', 'binary-tree-inorder', 'binary-tree-preorder', 'binary-tree-postorder'];
        
        // Group 2: Dynamic Programming (Uses Tables)
        const dpAlgos = ['fibonacci-dp', 'knapsack'];

        if (graphAlgos.includes(requestedId)) {
            res.render('visualizer', { algo: foundAlgorithm });
        } else if (dpAlgos.includes(requestedId)) {
            res.render('table-visualizer', { algo: foundAlgorithm });
        } else {
            // Group 3: Sorting & Searching (Uses Array Bars)
            res.render('array-visualizer', { algo: foundAlgorithm });
        }
    } else {
        res.redirect('/algorithms'); 
    }
});
router.get("/math-functions",(req,res)=>{
    res.render("math-function");
})
module.exports=router;