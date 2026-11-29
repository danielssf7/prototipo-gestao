import styles from "./InfoPessoa.module.css";

function InfoPessoa({ nome, idade, foto}) {
  let status = idade >= 18 ? "maior de idade" : "menor de idade";
                              //true              //false
  return (
    <div>
      <h2>Informações da pessoa</h2>
      <h2>{nome}</h2>
      <p>Idade: {idade} anos</p>
      <p>Status: {status}</p>
      {foto && <img className={styles.photo} src={foto} alt={nome} />}
    </div>
    

  );
}

export default InfoPessoa;