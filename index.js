const express = require("express");
const app = express();
const port = 8080;
const path = require("path");           //for accessing public and views into index.js
const { v4: uuidv4 } = require("uuid");
const methodOverride = require("method-override");

app.use(express.urlencoded({extended:true}));
app.use(methodOverride("_method"));

app.set("view engine", "ejs");
app.set("views", path.join(__dirname,"views"));

app.use(express.static(path.join(__dirname,"public")));

let posts = [
    {
        id : uuidv4(),
        username : "manasi",
        content : "I'm Computer engg student"
    },
    {
        id : uuidv4(),
        username : "samarth",
        content : "I'm Brother of manasi"
    },
    {
        id : uuidv4(),
        username : "Onjal",
        content : "Hi, keep doing study!"
    }
];

app.get("/posts", (req, res) => {
    res.render("index.ejs",{posts});
});

app.get("/posts/new", (req,res) => {
    res.render("new_post.ejs");
});

app.post("/posts",(req,res) => {
    let{username, content} = req.body;
    let id = uuidv4();
    posts.push({id,username, content});
    res.redirect("/posts");
});

app.get("/posts/:id", (req, res) => {
    let { id } = req.params;
    let post = posts.find((p) => id === p.id);
    res.render("show.ejs",{post});
});

// app.patch("/posts/:id", (req,res) => {
//     let { id } = req.params;
//     let newContent = req.body.content;
//     let post = posts.find((p) => id === p.id);
//     post.content = newContent;
//     console.log(post);
//     res.send("patch request working");
    
// });

app.patch("/posts/:id", (req, res) => {
    console.log("PATCH ROUTE IS WORKING!");

    let { id } = req.params;
    let newContent = req.body.content;

    console.log("Post ID:", id);
    console.log("New Content:", newContent);

    let post = posts.find((p) => id === p.id);

    if (!post) {
        return res.status(404).send("Post not found!");
    }

    post.content = newContent;

    console.log("Updated Post:", post);

    res.redirect("/posts");
});

app.get("/posts/:id/edit", (req,res) => {
    let { id } = req.params;
    let post = posts.find((p) => id === p.id);
    res.render("edit.ejs",{post});
});

app.delete("/posts/:id",(req, res) => {
    let { id } = req.params;
    posts = posts.filter((p) => id !== p.id);
    // res.render("index.ejs");
    res.redirect("/posts");
});

app.listen(port, () => {
    console.log("Listening to port : 8080");
});