import { useState, useEffect } from "react";
import "./CouponManager.css";

function CouponManager() {
  const [code, setCode] = useState("");
  const [discount, setDiscount] = useState("");
  const [coupons, setCoupons] = useState([]);

  // Load saved coupons from localStorage
  useEffect(() => {
    const savedCoupons = JSON.parse(localStorage.getItem("coupons"));
    if (savedCoupons) setCoupons(savedCoupons);
  }, []);

  // Save coupons to localStorage
  useEffect(() => {
    localStorage.setItem("coupons", JSON.stringify(coupons));
  }, [coupons]);

  // Add coupon with validation
  const addCoupon = () => {
    const trimmedCode = code.trim().toUpperCase();

    if (!trimmedCode || !discount) {
      alert("Enter coupon code and discount");
      return;
    }

    const discNum = Number(discount);
    if (isNaN(discNum) || discNum < 1 || discNum > 100) {
      alert("Discount must be a number between 1 and 100");
      return;
    }

    const duplicate = coupons.find(c => c.code === trimmedCode);
    if (duplicate) {
      alert("Coupon code already exists!");
      return;
    }

    setCoupons([...coupons, { code: trimmedCode, discount: discNum }]);
    setCode("");
    setDiscount("");
  };

  const deleteCoupon = (index) => {
    const newCoupons = coupons.filter((_, i) => i !== index);
    setCoupons(newCoupons);
  };

  return (
    <div className="container">
      <h1>🎟️ Manager</h1>

      <input
        type="text"
        placeholder="Coupon Code"
        value={code}
        onChange={(e) => setCode(e.target.value)}
      />

      <input
        type="number"
        placeholder="Discount (%)"
        value={discount}
        onChange={(e) => setDiscount(e.target.value)}
      />

      <button onClick={addCoupon}>Add Coupon</button>

      <ul>
        {coupons.map((coupon, index) => (
          <li key={index}>
            <span>
              {coupon.code} - {coupon.discount}%
            </span>
            <button onClick={() => deleteCoupon(index)}>❌</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default CouponManager;

