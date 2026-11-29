import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Rodape from './components/Rodape';
import Home from './pages/Home';
import Pessoas from './pages/Pessoas';
import Funcionarios from './pages/Funcionarios';
import Gerentes from './pages/Gerentes';

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/pessoas" element={<Pessoas />} />
          <Route path="/funcionarios" element={<Funcionarios />} />
          <Route path="/gerentes" element={<Gerentes />} />
        </Routes>
      </main>

      <Rodape />
    </BrowserRouter>
  );
}

export default App;