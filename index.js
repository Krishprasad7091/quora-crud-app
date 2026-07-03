const express = require("express");
const app = express();
const path = require("path");
const {v4 : uuidv4} = require("uuid");
const methodOverride = require("method-override");
app.use(methodOverride("_method"));
let posts = [
    {
        id : uuidv4(),
        username : "krishprasad",
        content : "I am a B.Tech CSE student, I am learning Web Development"
    },
    {
        id : uuidv4(),
        username : "sagarshit",
        content : "I am a BCA student, I am learning Data Analytics"
    },
    {
        id : uuidv4(),
        username : "rajeshkumar",
        content : "I am a B.Tech CSE student, I am learning AI and ML "
    }
]

app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"));

app.use(express.static(path.join(__dirname,"public")));
app.use(express.urlencoded({extended : true}));
app.use(express.json());

const port = 8080;
app.listen(port, () =>{                          //server statrs
    console.log(`app is listening to ${port}`);
})

app.get("/posts",(req,res) => {
    res.render("index.ejs",{posts});
})
 
app.get("/posts/new",(req,res) => {
    res.render("new.ejs");
})

app.post("/posts",(req,res) => {
    let id = uuidv4();
    let {username,content} = req.body;
    posts.push({id,username,content});
    res.redirect("/posts");
})

app.get("/posts/:id",(req,res) => {
    let {id} = req.params;
    let post = posts.find((p) => p.id === id);
    res.render("show.ejs",{post});
})

app.get("/posts/:id/edit",(req,res) => {
    let {id} = req.params;
    let post = posts.find((p) => p.id === id);
    res.render("edit.ejs",{post});
})
app.patch("/posts/:id",(req,res) =>{
    let {id} = req.params;
    let newContent = req.body.content;
    let post = posts.find((p) => p.id === id);
    post.content = newContent;
    res.redirect("/posts");
})

app.delete("/posts/:id",(req,res) => {
    let {id} = req.params;
    posts = posts.filter((p) => p.id !== id);
    res.redirect("/posts");
})