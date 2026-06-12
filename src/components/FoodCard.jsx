// src/components/FoodCard.jsx
import React from 'react';

function FoodCard(props) {
  const { name, type, price, image, rating, isBestSeller } = props;

  return (
    <div className="food-card">
      {/* โจทย์ขยาย: แสดงข้อความ อาหารขายดี */}
      {isBestSeller && <div className="bestseller-badge">อาหารขายดี</div>}
      
      <img src={image} alt={name} />
      
      <div className="food-content">
        <h2>{name}</h2>
        <p><strong>ประเภท:</strong> {type}</p>
        <p><strong>ราคา:</strong> {price} บาท</p>
        {/* โจทย์ขยาย: เพิ่มข้อมูล rating */}
        <p className="rating"><strong>รีวิว:</strong> {rating}</p>
        
        {/* โจทย์ขยาย: เพิ่มปุ่ม สั่งเลย */}
        <button className="order-btn" onClick={() => alert(`คุณได้สั่งซื้อ: ${name}`)}>
          สั่งเลย
        </button>
      </div>
    </div>
  );
}

export default FoodCard;