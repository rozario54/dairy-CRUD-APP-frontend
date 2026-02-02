import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import MyNavbar from './components/MyNavbar';
import Home from './pages/Home';
import AddDiary from './pages/AddDiary';
import EditDiary from './pages/EditDiary';
import './App.css';

function App() {
  return (
    <Router>
      <div className="d-flex flex-column min-vh-100">
        <MyNavbar />
        <main className="flex-grow-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/add" element={<AddDiary />} />
            <Route path="/edit/:id" element={<EditDiary />} />
          </Routes>
        </main>
        <footer className="footer mt-auto py-3 bg-light text-center">
          <div className="container-fluid">
            <span className="text-muted">© 2026 My Personal Diary</span>
          </div>
        </footer>
      </div>
    </Router>
  );
}

export default App;
