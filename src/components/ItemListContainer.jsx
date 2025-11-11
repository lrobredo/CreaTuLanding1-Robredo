import React from "react";

const ItemListContainer = ({ greeting }) => {
  return (
    <div className="container text-center mt-5">
      <h2 className="display-5">{greeting}</h2>
      <p className="text-muted">Check our latest offers and new products</p>
    </div>
  );
};

export default ItemListContainer;
