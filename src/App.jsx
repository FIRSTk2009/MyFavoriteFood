// src/App.jsx
import React from 'react';
import './App.css';
import foods from './data/foods';
import FoodCard from './components/FoodCard';

function App() {
  return (
    <div className="container">
      <h1 className="title">เมนูอาหารโปรดของฉัน</h1>
      <p className="subtitle">รวมรายการอาหารแสนอร่อยที่ทานกี่ครั้งก็ไม่เบื่อ</p>
      
      <div className="food-list">
        {foods.map((food) => (
          <FoodCard 
            key={food.id}
            name={food.name}
            type={food.type}
            price={food.price}
            image={food.image}
            rating={food.rating}
            isBestSeller={food.isBestSeller}
          />
        ))}
      </div>
    </div>
  );
}

export default App;