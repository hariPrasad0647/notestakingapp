import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Login from './components/login';
import NoteApp from './components/home';
import SignUpForm from './components/signup';
import './App.css';

function App() {
  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path="/register" element={<SignUpForm />} />
          <Route path="/login" element={<Login />} />
          <Route path="/" element={<NoteApp />} />
          {/* You can add a default route here if needed */}
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
