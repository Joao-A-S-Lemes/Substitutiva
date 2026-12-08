import { FormEvent, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { API_URL } from "../../api";

function RegistroCadastrar() {

  const [nome, setNome] = useState("");
  const [altura, setAltura] = useState("");
  const [peso, setPeso] = useState("");
  const navigate = useNavigate();

  async function cadastrar(e: FormEvent) {
    e.preventDefault();
    await axios.post(`${API_URL}/cadastrar`, {nome, altura, peso});
    navigate("/pages/imc/listar");
  }

  return (
    <div>
      <h1>Cadastrar Registro</h1>
      <form onSubmit={cadastrar}>
        <label>Nome: </label>
        <input type="text" value={nome}
               onChange={(e) => setNome(e.target.value)} />
        <label> Altura (m): </label>
        <input type="number" value={altura}
               onChange={(e) => setAltura(e.target.value)} />
        <label> Peso (kg): </label>
        <input type="number" value={peso}
               onChange={(e) => setPeso(e.target.value)} />
        <button type="submit">Cadastrar</button>
      </form>
    </div>
  );
}

export default RegistroCadastrar;