import InfoPessoa from "./InfoPessoa";

function CardPessoa({ nome, idade, foto, cargo }) {
  return (
    <div>
      <InfoPessoa nome={nome} idade={idade} foto={foto} />
      {cargo && <p>Função: {cargo}</p>}
    </div>
  );
}

export default CardPessoa;