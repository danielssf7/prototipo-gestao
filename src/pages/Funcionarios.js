import { useState } from "react";
import CardFuncionario from "../components/CardFuncionario";
import funcionarios from "../data/funcionarios";
import styles from "./Page.module.css";

function Funcionarios() {
  const [filtro, setFiltro] = useState("todos");
  const funcionariosFiltrados = funcionarios.filter((funcionario) => {
    if (filtro === "maiores") return funcionario.idade >= 18;
    if (filtro === "menores") return funcionario.idade < 18;
    return true;
  });

  return (
    <div className={styles.page}>
      <h1 className={styles.title}>Funcionários</h1>
      <div className={styles.filters}>
        <button className={styles.filterButton} onClick={() => setFiltro("todos")}>
          Todos
        </button>
        <button className={styles.filterButton} onClick={() => setFiltro("maiores")}>
          Maiores de idade
        </button>
        <button className={styles.filterButton} onClick={() => setFiltro("menores")}>
          Menores de idade
        </button>
      </div>
      <div className={styles.peopleGrid}>
        {funcionariosFiltrados.map((funcionario) => (
          <div className={styles.personCard} key={funcionario.id}>
            <CardFuncionario
              nome={funcionario.nome}
              idade={funcionario.idade}
              foto={funcionario.foto}
              salarioMensal={funcionario.salarioMensal}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export default Funcionarios;
