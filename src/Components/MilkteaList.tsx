import React from 'react';

function MilkteaList({ title, imgURL, price, rating, onAddToCart }) {
  return (
    <div className="milktea-card">
      <img src={imgURL} alt={title} className="milktea-img" />
      <h3>{title}</h3>
      <p>Price: ₱{price.toFixed(2)}</p>
      <p>Rating: ⭐ {rating}</p>
      <button onClick={onAddToCart}>Add to Cart</button>
    </div>
  );
}

export default MilkteaList;
