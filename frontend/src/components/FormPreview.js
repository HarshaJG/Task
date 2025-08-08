import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';


function FormPreview() {
  const { id } = useParams();
  const [form, setForm] = useState(null);
  const [answers, setAnswers] = useState([]);

  useEffect(() => {
    axios.get(`http://localhost:5000/api/forms/${id}`)
      .then(res => {
        setForm(res.data);
        setAnswers(new Array(res.data.questions.length).fill(''));
      });
  }, [id]);

  const handleAnswerChange = (idx, value) => {
    const updated = [...answers];
    updated[idx] = value;
    setAnswers(updated);
  };

  const handleSubmit = async () => {
    try {
      await axios.post(`http://localhost:5000/api/forms/${id}/response`, { answers });
      alert('Response submitted!');
    } catch (err) {
      alert('Error submitting response');
    }
  };

  if (!form) return <div className="flex justify-center items-center h-screen text-xl font-bold text-purple-700">Loading...</div>;

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-200 via-pink-200 to-purple-200 flex flex-col items-center py-10 px-2 animate-fadein">
      <div className="w-full max-w-2xl bg-white rounded-3xl shadow-2xl p-10 border-4 border-yellow-200">
        <h1 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-yellow-500 via-pink-500 to-purple-500 mb-8 text-center tracking-tight drop-shadow-lg animate-gradient">{form.title}</h1>
        {form.headerImage && (
          <img src={`http://localhost:5000/uploads/${form.headerImage}`} alt="Header" className="mb-8 w-full max-h-64 object-cover rounded-2xl shadow-lg" />
        )}
        <form onSubmit={e => { e.preventDefault(); handleSubmit(); }} className="flex flex-col gap-8">
          {form.questions.map((q, idx) => (
            <div key={idx} className="border-4 border-pink-200 rounded-2xl bg-gradient-to-r from-purple-100 via-pink-100 to-yellow-100 p-6 shadow-lg animate-fadein">
              <div className="font-extrabold text-xl text-pink-700 mb-3">{q.text}</div>
              {q.image && <img src={`http://localhost:5000/uploads/${q.image}`} alt="Q" className="mb-2 max-h-32 rounded-xl shadow" />}
              {q.type === 'categorize' && (
                <select
                  value={answers[idx]}
                  onChange={e => handleAnswerChange(idx, e.target.value)}
                  className="border-2 border-pink-300 rounded-xl p-3 text-lg w-full focus:outline-none focus:ring-4 focus:ring-pink-400 shadow-md"
                >
                  <option value="">Select option</option>
                  {q.options.map((opt, i) => <option key={i} value={opt}>{opt}</option>)}
                </select>
              )}
              {q.type === 'cloze' && (
                <input
                  type="text"
                  placeholder="Fill in the blank"
                  className="border-2 border-purple-300 rounded-xl p-3 text-lg w-full focus:outline-none focus:ring-4 focus:ring-purple-400 shadow-md"
                  value={answers[idx]}
                  onChange={e => handleAnswerChange(idx, e.target.value)}
                />
              )}
              {q.type === 'comprehension' && (
                <div>
                  <div className="italic mb-2 text-gray-700 bg-gray-100 p-2 rounded-xl shadow">{q.passage}</div>
                  <textarea
                    placeholder="Your answer"
                    className="border-2 border-yellow-300 rounded-xl p-3 text-lg w-full focus:outline-none focus:ring-4 focus:ring-yellow-400 shadow-md"
                    value={answers[idx]}
                    onChange={e => handleAnswerChange(idx, e.target.value)}
                  />
                </div>
              )}
            </div>
          ))}
          <button type="submit" className="bg-gradient-to-r from-green-400 via-yellow-400 to-pink-400 hover:from-green-500 hover:to-pink-500 text-white px-8 py-4 rounded-2xl font-extrabold shadow-xl transition-all duration-200 transform hover:scale-105">Submit</button>
        </form>
      </div>
    </div>
  );
}

export default FormPreview;
