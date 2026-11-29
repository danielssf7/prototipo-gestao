import { useState } from "react";
import CardPessoa from "../components/CardPessoa";
import styles from "./Page.module.css";

function Home() {
  const [filtro, setFiltro] = useState("todos");
  const listaPessoas = [
    { id: 1, nome: "João", idade: 25, cargo: "Gerente" },
    { id: 2, nome: "Maria", idade: 30, cargo: "Funcionário" },
    { id: 3, nome: "Pedro", idade: 28, cargo: "Funcionário" },
    { id: 4, nome: "Gabriel", idade: 17, cargo: "Funcionário" },
  ];

  const pessoasFiltradas = listaPessoas.filter((pessoa) => {
    if (filtro === "maiores") return pessoa.idade >= 18;
    if (filtro === "menores") return pessoa.idade < 18;
    return true;
  });

  return (
    <div className={styles.page}>
      <h1 className={styles.title}>Sistema de Gestão</h1>
      <p className={styles.description}>
        Use o menu acima para verificar Pessoas, Funcionários e Gerentes.
      </p>
      <div className={styles.filters}>
        <button className={styles.filterButton} onClick={() => setFiltro("todos")}>
          Todos
        </button>
        <button className={styles.filterButton} onClick={() => setFiltro("maiores")}>
          Maiores de 18
        </button>
        <button className={styles.filterButton} onClick={() => setFiltro("menores")}>
          Menores de 18
        </button>
      </div>
      <div className={styles.peopleGrid}>
        {pessoasFiltradas.map((pessoa) => (
          <div className={styles.personCard} key={pessoa.id}>
            <CardPessoa nome={pessoa.nome} idade={pessoa.idade} />
          </div>
        ))}
      </div>
    </div>
  );
}

export default Home;
