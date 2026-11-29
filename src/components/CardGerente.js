import { useState } from "react";
import CardFuncionario from "./CardFuncionario";
import funcionariosDisponiveis from "../data/funcionarios";

function CardGerente({ nome, idade, foto, salarioMensal }) {
  const [equipe, setEquipe] = useState([]);
  const [funcionarioSelecionado, setFuncionarioSelecionado] = useState("");
  const [erro, setErro] = useState("");

  function adicionarFuncionario(event) {
    event.preventDefault();

    const funcionario = funcionariosDisponiveis.find(
      (item) => String(item.id) === funcionarioSelecionado
    );

    if (!funcionario) {
      setErro("Selecione um funcionário da aba Funcionarios.");
      return;
    }

    if (equipe.some((item) => item.id === funcionario.id)) {
      setErro("Esse funcionário já está na equipe.");
      return;
    }

    setEquipe((equipeAtual) => [...equipeAtual, funcionario]);
    setFuncionarioSelecionado("");
    setErro("");
  }

  return (
    <div>
      <CardFuncionario
        nome={nome}
        idade={idade}
        foto={foto}
        salarioMensal={salarioMensal}
      />

      <h3>Cadastrar funcionário</h3>
      <form onSubmit={adicionarFuncionario}>
        <select
          value={funcionarioSelecionado}
          onChange={(e) => setFuncionarioSelecionado(e.target.value)}
          required
        >
          <option value="">Selecione um funcionário</option>
          {funcionariosDisponiveis.map((funcionario) => (
            <option key={funcionario.id} value={funcionario.id}>
              {funcionario.nome}
            </option>
          ))}
        </select>
        <button type="submit">Adicionar</button>
      </form>
      {erro && <p role="alert">{erro}</p>}

      <h3>Equipe do gerente ({equipe.length}) funcionários</h3>
      {equipe.length === 0 ? (
        <p>Não há funcionários cadastrados</p>
      ) : (
        <ul>
          {equipe.map((funcionario) => (
            <li key={funcionario.id}>
              Nome: {funcionario.nome}, salário mensal: {funcionario.salarioMensal}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default CardGerente;