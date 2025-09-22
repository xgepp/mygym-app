const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// Connessione a MongoDB (se non lo hai ancora, possiamo usare MongoDB Atlas o locale)
mongoose.connect("mongodb://localhost:27017/mygym", {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

const workoutSchema = new mongoose.Schema({
  esercizio: String,
  peso: Number,
  ripetizioni: Number,
  data: { type: Date, default: Date.now }
});

const Workout = mongoose.model("Workout", workoutSchema);

// Rotta per aggiungere un allenamento
app.post("/api/workouts", async (req, res) => {
  const workout = new Workout(req.body);
  await workout.save();
  res.json(workout);
});

// Rotta per leggere tutti gli allenamenti
app.get("/api/workouts", async (req, res) => {
  const workouts = await Workout.find();
  res.json(workouts);
});

app.listen(5000, () => console.log("✅ Server avviato su http://localhost:5000"));
