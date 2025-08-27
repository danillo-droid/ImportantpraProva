import { useState } from "react";
import "./Carrinho.css";

export default function Carrinho() {
  const [contador, setCarrinho] = useState(0)
  
  function adicionarItem () {
  setCarrinho(contador + 1) 
}

function removerItem () {
  if (contador!==0)
  setCarrinho(contador - 1)
}


//Crie uma função para remover um item ao carrinho validando para não deixar ficar negativo

return (
  <div className="carrinho-container">
      <span className="icone">🛒</span>
      <div className="Controle">
        <button className="btn" onClick={removerItem}>−</button>
        <span className="valor">{contador}</span>
        <button className="btn" onClick={ adicionarItem}>+</button>
      </div>
    </div>
  );

}

