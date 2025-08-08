import React, { useState } from 'react';
import axios from 'axios';

const questionTypes = [
  { value: 'categorize', label: 'Categorize' },
  { value: 'cloze', label: 'Cloze' },
  { value: 'comprehension', label: 'Comprehension' },
];


function FormEditor() {
  const [title, setTitle] = useState('');
  const [headerImage, setHeaderImage] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [previewLink, setPreviewLink] = useState('');

  const handleAddQuestion = () => {
    setQuestions([...questions, { type: '', text: '', image: null, options: [], passage: '' }]);
  };

  const handleQuestionChange = (idx, field, value) => {
    const updated = [...questions];
    updated[idx][field] = value;
    setQuestions(updated);
  };

  const handleImageChange = (idx, file) => {
    const updated = [...questions];
    updated[idx].image = file;
    setQuestions(updated);
  };

  const handleHeaderImageChange = (e) => {
    setHeaderImage(e.target.files[0]);
  };

  const handleSaveForm = async () => {
    const formData = new FormData();
    formData.append('title', title);
    if (headerImage) formData.append('headerImage', headerImage);
    formData.append('questions', JSON.stringify(questions.map(q => ({
      ...q,
      image: undefined // image will be handled separately
    }))));
    // TODO: handle question images upload
    try {
      const res = await axios.post('http://localhost:5000/api/forms', formData);
      setPreviewLink(`/form/${res.data._id}`);
      alert('Form saved!');
    } catch (err) {
      alert('Error saving form');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-200 via-purple-200 to-blue-200 flex flex-col items-center py-10 px-2 animate-fadein">
      <div className="w-full max-w-3xl bg-white rounded-3xl shadow-2xl p-10 border-4 border-pink-200">
        <h1 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 mb-8 text-center tracking-tight drop-shadow-lg animate-gradient">Custom Form Builder</h1>
        <div className="mb-8 flex flex-col gap-3">
          <input
            type="text"
            placeholder="Form Title"
            className="border-2 border-pink-300 rounded-xl p-4 text-xl focus:outline-none focus:ring-4 focus:ring-pink-400 shadow-md transition-all duration-200"
            value={title}
            onChange={e => setTitle(e.target.value)}
          />
          <label className="font-semibold text-purple-700">Header Image:</label>
          <input type="file" accept="image/*" onChange={handleHeaderImageChange} className="file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-base file:font-bold file:bg-pink-100 file:text-pink-700" />
        </div>
        <h2 className="text-3xl font-bold text-blue-700 mb-6">Questions</h2>
        <div className="flex flex-col gap-6">
          {questions.map((q, idx) => (
            <div key={idx} className="border-4 border-purple-200 rounded-2xl bg-gradient-to-r from-blue-100 via-purple-100 to-pink-100 p-6 shadow-lg animate-fadein">
              <div className="flex flex-col md:flex-row gap-6 items-center mb-3">
                <select
                  value={q.type}
                  onChange={e => handleQuestionChange(idx, 'type', e.target.value)}
                  className="border-2 border-blue-300 rounded-xl p-3 text-lg focus:outline-none focus:ring-4 focus:ring-blue-400 shadow-md"
                >
                  <option value="">Select Type</option>
                  {questionTypes.map(t => (
                    <option key={t.value} value={t.value}>{t.label}</option>
                  ))}
                </select>
                <input
                  type="text"
                  placeholder="Question Text"
                  className="border-2 border-purple-300 rounded-xl p-3 text-lg w-full focus:outline-none focus:ring-4 focus:ring-purple-400 shadow-md"
                  value={q.text}
                  onChange={e => handleQuestionChange(idx, 'text', e.target.value)}
                />
                <div>
                  <label className="block text-sm text-pink-600 font-semibold">Question Image:</label>
                  <input type="file" accept="image/*" onChange={e => handleImageChange(idx, e.target.files[0])} className="file:mr-2 file:py-1 file:px-2 file:rounded-xl file:border-0 file:text-xs file:font-bold file:bg-blue-100 file:text-blue-700" />
                </div>
              </div>
              {q.type === 'categorize' && (
                <input
                  type="text"
                  placeholder="Options (comma separated)"
                  className="border-2 border-blue-300 rounded-xl p-3 text-lg w-full focus:outline-none focus:ring-4 focus:ring-blue-400 mb-2 shadow-md"
                  value={q.options.join(',')}
                  onChange={e => handleQuestionChange(idx, 'options', e.target.value.split(','))}
                />
              )}
              {q.type === 'cloze' && (
                <input
                  type="text"
                  placeholder="Cloze options (comma separated)"
                  className="border-2 border-purple-300 rounded-xl p-3 text-lg w-full focus:outline-none focus:ring-4 focus:ring-purple-400 mb-2 shadow-md"
                  value={q.options.join(',')}
                  onChange={e => handleQuestionChange(idx, 'options', e.target.value.split(','))}
                />
              )}
              {q.type === 'comprehension' && (
                <textarea
                  placeholder="Passage text"
                  className="border-2 border-pink-300 rounded-xl p-3 text-lg w-full focus:outline-none focus:ring-4 focus:ring-pink-400 mb-2 shadow-md"
                  value={q.passage}
                  onChange={e => handleQuestionChange(idx, 'passage', e.target.value)}
                />
              )}
            </div>
          ))}
        </div>
        <div className="flex gap-6 mt-10 justify-center">
          <button className="bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 hover:from-pink-600 hover:to-blue-600 text-white px-8 py-4 rounded-2xl font-extrabold shadow-xl transition-all duration-200 transform hover:scale-105 animate-bounce">Add Question</button>
          <button className="bg-gradient-to-r from-green-400 via-blue-400 to-purple-400 hover:from-green-500 hover:to-purple-500 text-white px-8 py-4 rounded-2xl font-extrabold shadow-xl transition-all duration-200 transform hover:scale-105">Save Form</button>
        </div>
        {previewLink && (
          <div className="mt-8 text-center">
            <a href={previewLink} className="text-purple-700 underline font-bold text-xl hover:text-pink-500 transition-all duration-200">Preview/Fill Form</a>
          </div>
        )}
      </div>
    </div>
  );
}

export default FormEditor;
