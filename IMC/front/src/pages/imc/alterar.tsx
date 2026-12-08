import { useEffect, useState } from "react";
import axios from "axios";
import { API_URL } from "../../api";
import { Registro } from "../../models/registro";

function RegistroAlterar() {
  const [registros, setRegistros] = useState<Registro[]>([]);
  const [nome, setNome] = useState<Record<number, string>>({});
  const [altura, setAltura] = useState<Record<number, string>>({});
  const [peso, setPeso] = useState<Record<number, string>>({});

  useEffect(() => {
    carregarRegistros();
  }, []);

  async function carregarRegistros() {
    try {
      const resposta = await axios.get<Registro[]>(`${API_URL}/listar`);
      setRegistros(resposta.data);
    } catch {
      setRegistros([]);
    }
  }

  function paraNumero(valor: string | undefined, atual: number) {
    if (!valor || valor.trim() === "") return atual;
    const n = Number(valor.replace(",", "."));
    return isNaN(n) ? atual : n;
  }

  async function alterar(registro: Registro) {
    const dados = {
      nome: nome[registro.id]?.trim() || registro.nome,
      altura: paraNumero(altura[registro.id], registro.altura),
      peso: paraNumero(peso[registro.id], registro.peso),
    };

    
    await axios.put(`${API_URL}/alterar/${registro.id}`, dados);
    setNome({ ...nome, [registro.id]: "" });
    setAltura({ ...altura, [registro.id]: "" });
    setPeso({ ...peso, [registro.id]: "" });
    carregarRegistros();
    
  }

  return (
    <div>
      <h1>Alterar Registro</h1>
      <table border={1}>
        <thead>
          <tr>
            <th>Id</th>
            <th>Nome</th>
            <th>Altura</th>
            <th>Peso</th>
            <th>IMC</th>
            <th>Classificação</th>
            <th>Data de Criação</th>
            <th>Nova Altura</th>
            <th>Novo Peso</th>
            <th></th>
          </tr>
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
              <td>{registro.dataCriacao}</td>
              <td>
                <input
                  type="number"
                  step="0.01"
                  value={altura[registro.id] ?? ""}
                  onChange={(e) => setAltura({ ...altura, [registro.id]: e.target.value })}
                />
              </td>
              <td>
                <input
                  type="number"
                  step="0.1"
                  value={peso[registro.id] ?? ""}
                  onChange={(e) => setPeso({ ...peso, [registro.id]: e.target.value })}
                />
              </td>
              <td>
                <button onClick={() => alterar(registro)}>Salvar</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default RegistroAlterar;