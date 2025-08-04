import React, { useState } from 'react';
import MilkteaList from './Components/MilkteaList';
import img1 from './assets/images/imga.png';
import img2 from './assets/images/imgb.png';
import img3 from './assets/images/imgc.png';
import img4 from './assets/images/imgd.png';
import img5 from './assets/images/imge.png';
import img6 from './assets/images/imgf.png';
import img7 from './assets/images/imgg.png';
import img8 from './assets/images/imgh.png';
import img9 from './assets/images/imgi.png';
import img10 from './assets/images/imgj.png';
import img11 from './assets/images/imgk.png';
import img12 from './assets/images/imgl.png';
import './App.css';

function App() {
  const [cart, setCart] = useState([]);

  const addToCart = (item) => {
    setCart((prevCart) => [...prevCart, item]);
  };

  const removeFromCart = (indexToRemove) => {
    setCart((prevCart) => prevCart.filter((_, index) => index !== indexToRemove));
  };

  const handleCheckout = () => {
    alert(`Thank you for your purchase! Total: ₱${total.toFixed(2)}`);
    setCart([]);
  };

  const total = cart.reduce((acc, item) => acc + item.price, 0);

  return (
    <div>
      <h1 style={{ textAlign: 'center' }}>Milktea Flavor Shop</h1>

      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'flex-start', gap: '40px', padding: '20px', flexWrap: 'wrap' }}>

        {/* Product Rows */}
        <div style={{ display: 'flex', gap: '20px' }}>
          <MilkteaList title="Sugar Syrup" imgURL={img1} price={518.00} rating="4.9" onAddToCart={() => addToCart({ title: 'Sugar Syrup', price: 518.00 })} />
          <MilkteaList title="Winter Melon Syrup" imgURL={img2} price={150.00} rating="5.3" onAddToCart={() => addToCart({ title: 'Winter Melon Syrup', price: 150.00 })} />
          <MilkteaList title="Assam Black Tea Leaves" imgURL={img3} price={236.00} rating="3.5" onAddToCart={() => addToCart({ title: 'Assam Black Tea Leaves', price: 236.00 })} />
          <MilkteaList title="Cream Puff" imgURL={img4} price={109.00} rating="5.5" onAddToCart={() => addToCart({ title: 'Cream Puff', price: 109.00 })} />
        </div>

        <div style={{ display: 'flex', gap: '20px' }}>
          <MilkteaList title="FunFrappe Whipped Cream" imgURL={img5} price={204.00} rating="5.1" onAddToCart={() => addToCart({ title: 'FunFrappe Whipped Cream', price: 204.00 })} />
          <MilkteaList title="Crushed Coockies" imgURL={img6} price={134.00} rating="4.2" onAddToCart={() => addToCart({ title: 'Crushed Coockies', price: 134.00 })} />
          <MilkteaList title="White Bunny" imgURL={img7} price={102.00} rating="4.1" onAddToCart={() => addToCart({ title: 'White Bunny', price: 102.00 })} />
          <MilkteaList title="Thai Ice Tea" imgURL={img8} price={134.00} rating="2.8" onAddToCart={() => addToCart({ title: 'Thai Ice Tea', price: 134.00 })} />
        </div>

        <div style={{ display: 'flex', gap: '20px' }}>
          <MilkteaList title="Taro Milktea" imgURL={img9} price={102.00} rating="4.5" onAddToCart={() => addToCart({ title: 'Taro Milktea', price: 102.00 })} />
          <MilkteaList title="Red Velvet" imgURL={img10} price={102.00} rating="4.7" onAddToCart={() => addToCart({ title: 'Red Velvet', price: 102.00 })} />
          <MilkteaList title="Mactcha" imgURL={img11} price={155.00} rating="4" onAddToCart={() => addToCart({ title: 'Matcha', price: 155.00 })} />
          <MilkteaList title="Mango Cheesecake" imgURL={img12} price={102.00} rating="3" onAddToCart={() => addToCart({ title: 'Mango Cheesecake', price: 102.00 })} />
        </div>

        {/* Cart Section */}
        <div style={{
          minWidth: '250px',
          padding: '20px',
          border: '1px solid #ccc',
          borderRadius: '10px',
          boxShadow: '0 0 10px rgba(0,0,0,0.1)'
        }}>
          <h2>🛒 Cart</h2>
          {cart.length === 0 ? (
            <p>Your cart is empty.</p>
          ) : (
            <ul>
              {cart.map((item, index) => (
                <li key={index} style={{ marginBottom: '10px' }}>
                  {item.title} - ₱{item.price.toFixed(2)}{' '}
                  <button
                    style={{ marginLeft: '10px', color: 'white', backgroundColor: 'red', border: 'none', borderRadius: '5px', padding: '2px 8px', cursor: 'pointer' }}
                    onClick={() => removeFromCart(index)}
                  >
                    Remove
                  </button>
                </li>
              ))}
            </ul>
          )}
          <h3>Total: ₱{total.toFixed(2)}</h3>
          {cart.length > 0 && (
            <button onClick={handleCheckout}>Checkout</button>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
