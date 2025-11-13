const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const eventroutes = require('./routes/eventroute');
const User = require('./Data/user'); 

const app = express();

app.use(cors());
app.use(express.json());

// ✅ Always include a database name at the end of your MongoDB URI
mongoose.connect('mongodb+srv://vibhu:rogerthat@cluster0.52yq29f.mongodb.net/eventdb?retryWrites=true&w=majority')
  .then(() => console.log(" Mongoose connected successfully"))
  .catch((err) => console.log(" Connection error:", err));

app.get('/', (req, res) => {
  res.send("College Event Management Backend is running!");
});
app.post('/signup', async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // check if user exists
    const exists = await User.findOne({ email });
    if (exists) {
      return res.status(400).json({ message: "User already exists" });
    }

    // create new user
    const newUser = new User({ name, email, password });
    await newUser.save();

    res.status(201).json({ message: "User signed up successfully", user: newUser });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error signing up", error: err.message });
  }
});
app.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "User does not exist" });
    }

    if (user.password !== password) {
      return res.status(401).json({ message: "Incorrect password" });
    }

    res.status(200).json({ message: "User logged in successfully", user });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "An error occurred during login", error: err.message });
  }
});

app.use('/events', eventroutes);

app.listen(2000, () => {
  console.log(" Server is running on port 2000!");
});
