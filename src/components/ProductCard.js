import React from "react";

const ProductCard = ({ product, onOrder, isPopular, favouriteCount, onFavourite }) => {
  return (
    <li className="product-card">
      <div className="card-image">
        <img src={product.image} alt={product.name} />
        {isPopular && <span className="badge">🔥 Popular</span>}
        <button className="fav-button" onClick={onFavourite}>
          ❤️ {favouriteCount}
        </button>
      </div>

      <div className="card-body">
        <h3>{product.name}</h3>
        <p className="price">${product.basePrice}</p>
        <p className="addon-info">
          {product.addOns.length > 0
            ? product.addOns.length + " add-on(s) available"
            : "No add-ons"}
        </p>
        <button className="choose-button" onClick={() => onOrder(product)}>
          Order
        </button>
      </div>
    </li>
  );
}
export default ProductCard;