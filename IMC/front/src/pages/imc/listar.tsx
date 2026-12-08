import { useEffect, useState } from "react";
import axios from "axios";
import { API_URL } from "../../api";
import { Registro } from "../../models/registro";

function RegistroListar() {                       
  const [registros, setRegistros] = useState<Registro[]>([]);
  useEffect(() => {                              
    carregarRegistros();
  }, []);
  async function carregarRegistros() {            
    try {
      const resposta = await axios.get<Registro[]>(`${API_URL}/listar`);
      setRegistros(resposta.data);
    } catch (erro) {
      setRegistros([]);                           
    }
  }
  return (                                       
    <div>
      <h1>Listar Registros</h1>
      <table border={1}>
        <thead>
          <tr>
            <th>Id</th>
            <th>Nome</th>
            <th>Altura</th>
            <th>Peso</th>
            <th>Imc</th>
            <th>Classificação</th>
            <th>Data de Criação</th></tr>
        </thead>
        <tbody>
          {registros.map((registro) => (
            <tr key={registro.id}>
              <td>{registro.id}</td>
              <td>{registro.nome}</td>
              <td>{registro.altura}</td>
              <td>{registro.peso}</td>
              <td>{registro.imc}</td>
              <td>{registro.classificacao}</td>
              <td>{new Date(registro.dataCriacao).toLocaleString("pt-BR")}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
export default RegistroListar;