import ItemCount from "./ItemCount.jsx";

const ItemDetail = ({ product }) => (
  <div className="item-detail">
    <h2>{product.name}</h2>
    <p>{product.description}</p>
    <p><b>Precio:</b> ${product.price}</p>
    <ItemCount />
  </div>
);

export default ItemDetail;
