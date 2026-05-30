import express from "express";
import bodyParser from "body-parser";

const app = express();
const port = 1825;

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static("public"));

app.set("view engine", "ejs");

let posts = [];

// Home Page
app.get("/", (req, res) => {
    res.render("index", { posts });
});

// Create Post
app.post("/create", (req, res) => {

    const newPost = {
        title: req.body.title,
        content: req.body.content
    };

    posts.push(newPost);

    res.redirect("/");
});

// Delete Post
app.post("/delete/:id", (req, res) => {

    const id = req.params.id;

    posts.splice(id, 1);

    res.redirect("/");
});

// Edit Page
app.get("/edit/:id", (req, res) => {

    const id = req.params.id;

    res.render("edit", {
        post: posts[id],
        id: id
    });

});

// Save Edited Post
app.post("/edit/:id", (req, res) => {

    const id = req.params.id;

    posts[id] = {
        title: req.body.title,
        content: req.body.content
    };

    res.redirect("/");
});

app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});