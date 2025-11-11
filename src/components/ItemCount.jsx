import { useState } from "react";

const ItemCount = () => {
  const [count, setCount] = useState(1);

  return (
    <div className="item-count">
      <button onClick={() => count > 1 && setCount(count - 1)}>-</button>
      <span>{count}</span>
      <button onClick={() => setCount(count + 1)}>+</button>
      <button className="add-to-cart">Agregar al carrito</button>
    </div>
  );
};

export default ItemCount;
