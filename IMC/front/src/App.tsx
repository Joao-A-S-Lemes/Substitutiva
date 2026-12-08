import { Link, Route, Routes } from "react-router-dom";
import RegistroListar from "./pages/imc/listar";
import RegistroCadastrar from "./pages/imc/cadastrar";
import RegistroAlterar from "./pages/imc/alterar";

function App() {
  return (
    <div>
      <nav style={{ display: "flex", gap: "16px" }}>
        <Link to="/pages/imc/listar">Listar</Link>
        <Link to="/pages/imc/cadastrar">Cadastrar</Link>
        <Link to="/pages/imc/alterar">Alterar</Link>
        </nav>
      <Routes>
        <Route path="/" element={<RegistroListar />} />
        <Route path="/pages/imc/listar" element={<RegistroListar />} />
        <Route path="/pages/imc/cadastrar" element={<RegistroCadastrar />} />
        <Route path="/pages/imc/alterar" element={<RegistroAlterar/>} />
        
      </Routes>
    </div>
  );
}
export default App;