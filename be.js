require("dotenv").config();
const express = require("express");
const sqlite3 = require("sqlite3");
const app = express();

const db = new sqlite3.Database("Database/movies.sqlite3"); // กำหนดเส้นทางเรียกใช้ไฟล์ฐานข้อมูล
app.use(express.json());

db.run(`
    CREATE TABLE IF NOT EXISTS movies (
        MovieID INTEGER PRIMARY KEY AUTOINCREMENT,
        Title TEXT,
        Genre TEXT,
        Year INTEGER,
        Director TEXT
    )
`);

db.run(`
    CREATE TABLE IF NOT EXISTS actors (
        ActorID INTEGER PRIMARY KEY AUTOINCREMENT,
        Name TEXT,
        BirthDate INTEGER,
        Nationality TEXT
    )
`);

db.run(`
    CREATE TABLE IF NOT EXISTS movie_actors (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        MovieID INTEGER,
        ActorID INTEGER,
        FOREIGN KEY (MovieID) REFERENCES movies(MovieID),
        FOREIGN KEY (ActorID) REFERENCES actors(ActorID)
    )
`);

// ----------------------- API Movie -----------------------
app.get("/movies", (req, res) => {
    db.all("SELECT * FROM movies", (err, rows) => {
        if (err) {
            res.status(500).send(err);
        } else {
            res.json(rows);
        }
    });
});

app.get("/movies/:id", (req, res) => {
    db.get("SELECT * FROM movies WHERE MovieID = ?", req.params.id, (err, rows) => {
        if (err) {
            res.status(500).send(err);
        } else {
            if (!rows) {
                res.status(404).send("Movie not found");
            } else {
                res.json(rows);
            }
        }
    });
});

app.post("/movies", (req, res) => {
    const movie = req.body;
    db.run(
        "INSERT INTO movies (Title, Genre, Year, Director) VALUES (?, ?, ?, ?)",
        [movie.Title, movie.Genre, movie.Year, movie.Director],
        function (err) {
            if (err) {
                res.status(500).send(err);
            } else {
                movie.id = this.lastID;
                res.send(movie);
            }
        }
    );
});

app.put("/movies/:id", (req, res) => {
    const movie = req.body;
    db.run(
        "UPDATE movies SET Title = ?, Genre = ?, Year = ?, Director = ? WHERE MovieID = ?",
        [movie.Title, movie.Genre, movie.Year, movie.Director, req.params.id],
        function (err) {
            if (err) {
                res.status(500).send(err);
            } else {
                res.send(movie);
            }
        }
    );
});

app.delete("/movies/:id", (req, res) => {
    db.run("DELETE FROM movies WHERE MovieID = ?", req.params.id, function (err) {
        if (err) {
            res.status(500).send(err);
        } else {
            res.send({});
        }
    });
});

// ----------------------- API Actor -----------------------
app.get("/actors", (req, res) => {
    db.all("SELECT * FROM actors", (err, rows) => {
        if (err) {
            res.status(500).send(err);
        } else {
            res.json(rows);
        }
    });
});

app.get("/actors/:id", (req, res) => {
    db.get("SELECT * FROM actors WHERE ActorID = ?", req.params.id, (err, rows) => {
        if (err) {
            res.status(500).send(err);
        } else {
            if (!rows) {
                res.status(404).send("Actor not found");
            } else {
                res.json(rows);
            }
        }
    });
});

app.post("/actors", (req, res) => {
    const actor = req.body;
    db.run(
        "INSERT INTO actors (Name, BirthDate, Nationality) VALUES (?, ?, ?)",
        [actor.Name, actor.BirthDate, actor.Nationality],
        function (err) {
            if (err) {
                res.status(500).send(err);
            } else {
                actor.id = this.lastID;
                res.send(actor);
            }
        }
    );
});

app.put("/actors/:id", (req, res) => {
    const actor = req.body;
    db.run(
        "UPDATE actors SET Name = ?, BirthDate = ?, Nationality = ? WHERE ActorID = ?",
        [actor.Name, actor.BirthDate, actor.Nationality, req.params.id],
        function (err) {
            if (err) {
                res.status(500).send(err);
            } else {
                res.send(actor);
            }
        }
    );
});

app.delete("/actors/:id", (req, res) => {
    db.run("DELETE FROM actors WHERE ActorID = ?", req.params.id, function (err) {
        if (err) {
            res.status(500).send(err);
        } else {
            res.send({});
        }
    });
});

// ----------------------- API Movie_actor -----------------------
app.get("/movie_actors", (req, res) => {
    const query = `
        SELECT 
            movie_actors.id,
            movies.Title AS MovieTitle,
            actors.Name AS ActorName
        FROM 
            movie_actors
        INNER JOIN 
            movies ON movie_actors.MovieID = movies.MovieID
        INNER JOIN 
            actors ON movie_actors.ActorID = actors.ActorID
    `;
    db.all(query, (err, rows) => {
        if (err) {
            res.status(500).send(err);
        } else {
            res.json(rows);
        }
    });
});

app.post("/movie_actors", (req, res) => {
    const { MovieID, ActorID } = req.body;
    db.run(
        "INSERT INTO movie_actors (MovieID, ActorID) VALUES (?, ?)",
        [MovieID, ActorID],
        function (err) {
            if (err) {
                res.status(500).send(err);
            } else {
                res.send({ id: this.lastID, MovieID, ActorID });
            }
        }
    );
});

app.delete("/movie_actors/:id", (req, res) => {
    db.run("DELETE FROM movie_actors WHERE id = ?", req.params.id, function (err) {
        if (err) {
            res.status(500).send(err);
        } else {
            res.send({});
        }
    });
});
const port = 3000;

app.listen(port, () => console.log(`Listening on port http://localhost:${port}...`));
