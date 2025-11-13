const mongoose = require('mongoose');
const Event = require('./models/Event');
const Participant = require('./models/Participant');
require('dotenv').config();

// Connect to MongoDB
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/event-app', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(async () => {
  console.log('MongoDB connected for seeding');

  // Clear existing data
  await Event.deleteMany({});
  await Participant.deleteMany({});

  // Create sample participants
  const participant1 = new Participant({
    name: 'John Doe',
    email: 'john@example.com',
    phone: '123-456-7890',
  });

  const participant2 = new Participant({
    name: 'Jane Smith',
    email: 'jane@example.com',
    phone: '098-765-4321',
  });

  const participant3 = new Participant({
    name: 'Bob Johnson',
    email: 'bob@example.com',
    phone: '555-123-4567',
  });

  const participant4 = new Participant({
    name: 'Alice Brown',
    email: 'alice@example.com',
    phone: '444-987-6543',
  });

  await participant1.save();
  await participant2.save();
  await participant3.save();
  await participant4.save();

  // Create sample events
  const event1 = new Event({
    name: 'Tech Conference 2023',
    date: new Date('2023-12-01'),
    location: 'San Francisco, CA',
    description: 'Annual technology conference featuring the latest in tech innovations.',
    participants: [participant1._id, participant2._id],
  });

  const event2 = new Event({
    name: 'Music Festival',
    date: new Date('2023-07-15'),
    location: 'Austin, TX',
    description: 'A weekend of live music performances from various artists.',
    participants: [participant3._id, participant4._id],
  });

  await event1.save();
  await event2.save();

  // Update participants with event references
  participant1.events.push(event1._id);
  participant2.events.push(event1._id);
  participant3.events.push(event2._id);
  participant4.events.push(event2._id);

  await participant1.save();
  await participant2.save();
  await participant3.save();
  await participant4.save();

  console.log('Sample data seeded successfully');
  process.exit();
})
.catch(err => {
  console.error('MongoDB connection error:', err);
  process.exit(1);
});
