import InfoPessoa from "./InfoPessoa";

function CardFuncionario({ nome, idade, foto, salarioMensal }) {
  const salarioAnual = salarioMensal * 12;
  let auxilioTransporte = salarioMensal <= 2500 ? 200 : 0;

  return (
    <div>
      <InfoPessoa nome={nome} idade={idade} foto={foto} />
      <p>Salario Mensal: {salarioMensal}</p>
      <p>Salario Anual: {salarioAnual}</p>
      <p>Auxilio Transporte: {auxilioTransporte}</p>
    </div>
  );
}

export default CardFuncionario;