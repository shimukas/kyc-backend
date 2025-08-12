const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

// Setup
const app = express();
app.use(cors());
app.use(express.json());

// Connect to MongoDB (replace with your URI)
mongoose.connect('YOUR_MONGO_URI', { useNewUrlParser: true, useUnifiedTopology: true });

// Model
const Verification = mongoose.model('Verification', {
  clientName: String,
  service: String,
  date: String,
  status: { type: String, default: 'Pending' }
});

// Routes
app.get('/api/verifications', async (req, res) => {
  const data = await Verification.find();
  res.json(data);
});

app.post('/api/verifications', async (req, res) => {
  const { clientName, service } = req.body;
  const newVerification = new Verification({
    clientName,
    service,
    date: new Date().toISOString().split('T')[0],
    status: 'Pending'
  });
  await newVerification.save();
  res.json(newVerification);
});

// Server
app.listen(5000, () => console.log('✅ Backend running at http://localhost:5000'));
