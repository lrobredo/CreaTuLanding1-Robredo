import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { products } from "../data/products.js";
import ItemList from "../components/ItemList.jsx";

const ItemListContainer = ({ greeting }) => {
  const [items, setItems] = useState([]);
  const { categoryId } = useParams();

  useEffect(() => {
    const getProducts = new Promise((resolve) => {
      setTimeout(() => {
        resolve(categoryId ? products.filter(p => p.category === categoryId) : products);
      }, 800);
    });

    getProducts.then(setItems);
  }, [categoryId]);

  return (
    <div className="container">
      {greeting && <h2>{greeting}</h2>}
      <ItemList items={items} />
    </div>
  );
};

export default ItemListContainer;
