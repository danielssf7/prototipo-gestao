import CardPessoa from "../components/CardPessoa";
import funcionarios from "../data/funcionarios";
import gerentes from "../data/gerentes";
import styles from "./Page.module.css";

function Pessoas() {
  const pessoas = [
    ...funcionarios.map((pessoa) => ({ ...pessoa, cargo: "Funcionário" })),
    ...gerentes.map((pessoa) => ({ ...pessoa, cargo: "Gerente" })),
  ];

  return (
    <div className={styles.page}>
      <h1 className={styles.title}>Pessoas</h1>
      <div className={styles.peopleGrid}>
        {pessoas.map((pessoa) => (
          <div
            className={styles.personCard}
            key={`${pessoa.cargo}-${pessoa.id}`}
          >
            <CardPessoa
              nome={pessoa.nome}
              idade={pessoa.idade}
              foto={pessoa.foto}
              cargo={pessoa.cargo}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export default Pessoas;
