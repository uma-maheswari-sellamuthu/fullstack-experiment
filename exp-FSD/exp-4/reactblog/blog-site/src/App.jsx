import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './App.css';
import Article from './pages/Article';

// Components & Pages
import Navbar from './components/Navbar'; 
import Home from './pages/Home';       // Importing your Home page
import About from './pages/about';     // Importing your About page

function App() {
  return (
    // BrowserRouter MUST wrap everything that uses routing or <Link> tags
    <BrowserRouter>
      <div className="app-wrapper">
        
        {/* Navbar stays outside of Routes so it shows on every page */}
        <Navbar />

        {/* Main Content Area */}
        <main className="main-content">
          <Routes>
            {/* When the URL is "/", show the Home component */}
            <Route path="/" element={<Home />} />
            
            {/* When the URL is "/about", show the About component */}
            <Route path="/about" element={<About />} />
            <Route path="/post/:id" element={<Article />} />
          </Routes>
        </main>

        {/* Footer stays outside of Routes so it shows on every page */}
        <footer className="footer">
          <div className="footer-container">
            <p>&copy; {new Date().getFullYear()} MyApp Inc. All rights reserved.</p>
          </div>
        </footer>
        
      </div>
    </BrowserRouter>
  );
}

export default App;