const express = require("express");
const { z } = require("zod");
const app = express();
const port = 3000;
app.use(express.json());
let counter = 1;

const userSchema = z.object({
  username: z.string().min(4).max(15),
  password: z.string().min(4).max(15),
  email: z.string().email()
});
const signinSchema = z.object({
  username: z.string(),
  password: z.string()
});
const db = {
  users: [],
  movies: [
    {
      id: 1,
      title: "Inception",
      genre: "Sci-Fi",
      duration: 148,
      shows: [
        {
          showId: 101,
          time: "10:00 AM",
          pricePerSeat: 200,
          availableSeats: 50
        },
        {
          showId: 102,
          time: "2:00 PM",
          pricePerSeat: 250,
          availableSeats: 50
        },
        {
          showId: 103,
          time: "6:00 PM",
          pricePerSeat: 300,
          availableSeats: 50
        }
      ]
    },
    {
      id: 2,
      title: "The Dark Knight",
      genre: "Action",
      duration: 152,
      shows: [
        {
          showId: 201,
          time: "11:00 AM",
          pricePerSeat: 200,
          availableSeats: 50
        },
        {
          showId: 202,
          time: "3:00 PM",
          pricePerSeat: 250,
          availableSeats: 50
        },
        {
          showId: 203,
          time: "7:00 PM",
          pricePerSeat: 300,
          availableSeats: 50
        }
      ]
    },
    {
      id: 3,
      title: "Interstellar",
      genre: "Sci-Fi",
      duration: 169,
      shows: [
        {
          showId: 301,
          time: "12:00 PM",
          pricePerSeat: 250,
          availableSeats: 50
        },
        {
          showId: 302,
          time: "5:00 PM",
          pricePerSeat: 300,
          availableSeats: 50
        }
      ]
    }
  ]
};

app.post("/signup", function (req, res) {

  const result = userSchema.safeParse(req.body);

  if (!result.success) {
    return res.status(401).json({
      success: false,
      message: "Invalid input"
    });
  }

  const { username, password, email } = req.body;

  if (db.users.filter(x => x.email === email).length > 0) {

    return res.status(401).json({
      success: false,
      message: "User with this email already exists"
    });
  }

  db.users.push({
    id: counter++,
    username,
    password,
    email,
    token: null,
    bookings: []
  });
 
  return res.status(201).json({
    success: true,
    message: "User created successfully",
    userId: counter - 1
  });

});


app.post("/signin", function (req, res) {

  const result = signinSchema.safeParse(req.body);

  if (!result.success) {

    return res.status(401).json({
      success: false,
      message: "Invalid input"
    });

  }

  const { username, password } = req.body;

  const user = db.users.find(
    x => x.username === username &&
         x.password === password
  );

  if (!user) {

    return res.status(401).json({
      success: false,
      message: "Incorrect credentials"
    });

  }

  const token = Math.random().toString();

  user.token = token;

  return res.status(200).json({
    success: true,
    message: "Signin successful",
    token
  });

});


app.get("/movies",function(req, res){
    res.status(200).json({
    success: true,
    movies: db.movies
  });
});

app.get("/movies/:movieId",function(req,res){
  const movieId = Number(req.params.movieId);

  const movie = db.movies.find(x=> x.id== movieId);
  if(!movie){
    return res.status(404).json({
      success: false,
      message: "Movie not found"
    });
  }

  return res.status(200).json({
    success: true,
    movie
  })
})
app.get("/movies/:movieId/shows", function(req, res){
  const movieId = Number(req.params.movieId);
  const movie = db.movies.find(x=> x.id == movieId);
  if(!movie){
    return res.status(404).json({
      success: false,
      message: "Movie not found"
    });
  }
  return res.status(200).json({
      success: true,
      shows: movie.shows
  });
  
})

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});