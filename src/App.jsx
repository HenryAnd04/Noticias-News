import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import NavBar from './Components/NavBar';
import Home from './Pages/Home';
import News from './Pages/News';
import Categories from './Pages/Categories';
import './App.css';


function App() {
  return (
    <Router>
      <div className="app-shell">
        <NavBar />

        <main className="page">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/news" element={<News />} />
            <Route path="/categories" element={<Categories />} />
          </Routes>
        </main>
      </div>
    </Router>
  )
}

export default App
