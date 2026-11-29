import CardGerente from "../components/CardGerente";
import gerentes from "../data/gerentes";
import styles from "./Page.module.css";

function Gerentes() {
  return (
    <div className={styles.page}>
      <h1 className={styles.title}>Gerentes</h1>
      <div className={styles.peopleGrid}>
        {gerentes.map((gerente) => (
          <div className={styles.personCard} key={gerente.id}>
            <CardGerente
              nome={gerente.nome}
              idade={gerente.idade}
              foto={gerente.foto}
              salarioMensal={gerente.salarioMensal}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export default Gerentes;
