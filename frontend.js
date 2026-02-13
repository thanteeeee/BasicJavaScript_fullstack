const express = require('express');
const axios = require('axios');
const app = express();
const path = require('path')
var bodyParser = require('body-parser');

const base_url = "http://localhost:3000"; // url server backend
app.set("views",path.join(__dirname,"/public/views"))
app.set('view engine', 'ejs');
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, 'public')));


app.use(bodyParser.urlencoded({ extended: false }));

app.get("/", async (req, res) => {
    try {
        const response = await axios.get(base_url + '/movies');
        console.log(response.data)
        res.render("movies", { movie: response.data });
    } catch (err) {
        console.log(err);
        res.status(500).send('Error');
    }
});

app.get("/movies/:id", async (req, res) => {
    try {
        const response = await axios.get(base_url + '/movies/' + req.params.id);
        res.render("movie", { movie: response.data });
    } catch (err) {
        console.log(err);
        res.status(500).send('Error');
    }
});

app.get("/movies_add", (req, res) => {
    res.render("movies_add");
});

app.post("/movies_add", async (req, res) => {
    try {
        const data = { Title: req.body.Title,
        Genre : req.body.Genre,
        Year : req.body.Year,
        Director: req.body.Director };
        await axios.post(base_url + '/movies', data);
        res.redirect("/");
    } catch (err) {
        console.log(err);
        res.status(500).send('Error');
    }
});

app.get("/movies_update/:id", async (req, res) => {
    try {
        const response = await axios.get(base_url + '/movies/' + req.params.id);
        res.render("movies_update", { movie: response.data });
    } catch (err) {
        console.log(err);
        res.status(500).send('Error');
    }
});

app.post("/movies_update/:id", async (req, res) => {
    try {
        const data = { Title: req.body.Title,
            Genre : req.body.Genre,
            Year : req.body.Year,
            Director: req.body.Director };
        await axios.put(base_url + '/movies/' + req.params.id, data);
        res.redirect("/");
    } catch (err) {
        console.log(err);
        res.status(500).send('Error');
    }
});

app.get("/movies_delete/:id", async (req, res) => {
    try {
        await axios.delete(base_url + '/movies/' + req.params.id);
        res.redirect("/");
    } catch (err) {
        console.log(err);
        res.status(500).send('Error');
    }
});
// -------------------- front Actor -----------------------
app.get("/actors", async (req, res) => {
    try {
        const response = await axios.get(base_url + '/actors');
        console.log(response.data)
        res.render("actors", { actor: response.data });
    } catch (err) {
        console.log(err);
        res.status(500).send('Error');
    }
});
app.get("/actors_add", (req, res) => {
    res.render("actors_add");
});

app.post("/actors_add", async (req, res) => {
    try {
        const data = { Name: req.body.Name,
            BirthDate : req.body.BirthDate,
            Nationality : req.body.Nationality
         };
        await axios.post(base_url + '/actors', data);
        res.redirect("/actors");
    } catch (err) {
        console.log(err);
        res.status(500).send('Error');
    }
});
app.get("/actors_update/:id", async (req, res) => {
    try {
        const response = await axios.get(base_url + '/actors/' + req.params.id);
        res.render("actors_update", { actor: response.data });
    } catch (err) {
        console.log(err);
        res.status(500).send('Error');
    }
});

app.post("/actors_update/:id", async (req, res) => {
    try {
        const data = { Name: req.body.Name,
            BirthDate : req.body.BirthDate,
            Nationality : req.body.Nationality
         };
        await axios.put(base_url + '/actors/' + req.params.id, data);
        res.redirect("/actors");
    } catch (err) {
        console.log(err);
        res.status(500).send('Error');
    }
});
app.get("/actors_delete/:id", async (req, res) => {
    try {
        await axios.delete(base_url + '/actors/' + req.params.id);
        res.redirect("/actors");
    } catch (err) {
        console.log(err);
        res.status(500).send('Error');
    }
});
// -------------------- Movie Actor -----------------------
app.get("/movie_actor", async (req, res) => {
    try {
        const response = await axios.get(base_url + '/movie_actors');
        console.log(response.data)
        res.render("movie_actors", { movie_actor: response.data });
    } catch (err) {
        console.log(err);
        res.status(500).send('Error');
    }
});
app.listen(5500, () => {
    console.log(`http://localhost:5500`);
});
