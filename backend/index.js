const express = require('express');
const mongoose = require('mongoose');
const multer = require('multer');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());
app.use('/uploads', express.static('uploads'));

// MongoDB connection (to be set up by you)
// Add your MongoDB connection string below:
// Example: mongoose.connect('mongodb+srv://username:password@cluster.mongodb.net/dbname', { useNewUrlParser: true, useUnifiedTopology: true });
// mongoose.connect('YOUR_MONGODB_URI', { useNewUrlParser: true, useUnifiedTopology: true });

// Models
const Form = require('./models/Form');
const Response = require('./models/Response');

// Multer setup for image uploads
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads/');
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + '-' + file.originalname);
  }
});
const upload = multer({ storage });

// API routes
app.post('/api/forms', upload.single('headerImage'), async (req, res) => {
  try {
    const { title } = req.body;
    let questions = JSON.parse(req.body.questions);
    let headerImage = req.file ? req.file.filename : '';

    // Handle question images (not implemented in frontend yet)
    // For now, set image to empty string
    questions = questions.map(q => ({ ...q, image: '' }));

    const form = new Form({ title, headerImage, questions });
    await form.save();
    res.json(form);
  } catch (err) {
    res.status(400).json({ error: 'Error creating form' });
  }
});

app.get('/api/forms/:id', async (req, res) => {
  try {
    const form = await Form.findById(req.params.id);
    if (!form) return res.status(404).json({ error: 'Form not found' });
    res.json(form);
  } catch (err) {
    res.status(400).json({ error: 'Error fetching form' });
  }
});

app.post('/api/forms/:id/response', async (req, res) => {
  try {
    const { answers } = req.body;
    const response = new Response({ formId: req.params.id, answers });
    await response.save();
    res.json({ success: true });
  } catch (err) {
    res.status(400).json({ error: 'Error saving response' });
  }
});

app.listen(5000, () => {
  console.log('Backend running on port 5000');
});
