import React from "react";
import Button from "./Button";

function ProductCard({ name, category, price, image, badge, accent, onAdd }) {
  return (
    <article className="product-card" style={{ "--accent": accent }}>
      <div className="product-art">
        <img src={image} alt={name} />
        <span className="product-badge">{badge}</span>
      </div>
      <div className="product-details">
        <p className="eyebrow">{category}</p>
        <h3>{name}</h3>
        <div className="product-bottom">
          <strong>${price.toFixed(2)}</strong>
          <Button text="Add to collection" color={accent} variant="outline" onClick={() => onAdd(name)} />
        </div>
      </div>
    </article>
  );
}

export default ProductCard;