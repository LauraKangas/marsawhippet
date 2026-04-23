import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Info from './pages/Info';
import Contact from './pages/Contact';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Kaikki sivut kuuluvat Layoutin sisään */}
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="lisatietoa" element={<Info />} />
          <Route path="yhteystiedot" element={<Contact />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

function Navigation() {
  return (
    <nav>
      <Link to="/">Kotisivu</Link> | 
      <Link to="/lisatietoa">Lisätietoa</Link> | 
      <Link to="/yhteystiedot">Ota yhteyttä</Link>
    </nav>
  );
}


export default App;