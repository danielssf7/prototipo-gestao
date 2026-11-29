import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav>
        <h2>Sistema de gestao de lojas</h2>
        <ul>
          <li><Link to ="/">inicio</Link></li>
          <li><Link to ="/pessoas">pessoas</Link></li>
          <li><Link to ="/funcionarios">funcionarios</Link></li>
          <li><Link to ="/gerentes">gerentes</Link></li>
        </ul> 
        <hr/> 
    </nav>
  );
}

export default Navbar;