const mongoose = require('mongoose');

const QuestionSchema = new mongoose.Schema({
  type: { type: String, required: true }, // categorize, cloze, comprehension
  text: { type: String, required: true },
  image: { type: String },
  options: { type: Array }, // for categorize, cloze
  passage: { type: String }, // for comprehension
});

const FormSchema = new mongoose.Schema({
  title: { type: String, required: true },
  headerImage: { type: String },
  questions: [QuestionSchema],
});

module.exports = mongoose.model('Form', FormSchema);
