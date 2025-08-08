import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import FormEditor from './components/FormEditor';
import FormPreview from './components/FormPreview';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<FormEditor />} />
        <Route path="/form/:id" element={<FormPreview />} />
      </Routes>
    </Router>
  );
}

export default App;
