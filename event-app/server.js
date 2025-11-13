const express = require('express');
const mongoose = require('mongoose');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.static('public'));

// Connect to MongoDB
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/event-app', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('MongoDB connected'))
.catch(err => console.error('MongoDB connection error:', err));

// Routes
app.get('/', (req, res) => {
  res.sendFile(__dirname + '/public/event-participants.html');
});

// API Routes
const Event = require('./models/Event');
const Participant = require('./models/Participant');

app.get('/api/events', async (req, res) => {
  try {
    const events = await Event.find().populate('participants');
    res.json(events);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/participants', async (req, res) => {
  try {
    const participants = await Participant.find().populate('events');
    res.json(participants);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/events/:eventId/participants', async (req, res) => {
  try {
    const event = await Event.findById(req.params.eventId).populate({
      path: 'participants',
      select: 'name email phone'
    });
    if (!event) {
      return res.status(404).json({ error: 'Event not found' });
    }
    res.json(event.participants);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
