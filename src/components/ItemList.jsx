import Item from "./Item.jsx";

const ItemList = ({ items }) => (
  <div className="item-list">
    {items.map(item => <Item key={item.id} item={item} />)}
  </div>
);

export default ItemList;
