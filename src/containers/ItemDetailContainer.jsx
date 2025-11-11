import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { products } from "../data/products.js";
import ItemDetail from "../components/ItemDetail.jsx";

const ItemDetailContainer = () => {
  const [product, setProduct] = useState(null);
  const { itemId } = useParams();

  useEffect(() => {
    const getProduct = new Promise((resolve) => {
      setTimeout(() => {
        resolve(products.find(p => p.id === parseInt(itemId)));
      }, 800);
    });

    getProduct.then(setProduct);
  }, [itemId]);

  return (
    <div className="container">
      {product ? <ItemDetail product={product} /> : <p>Cargando...</p>}
    </div>
  );
};

export default ItemDetailContainer;
