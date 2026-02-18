// import { useNavigate } from "react-router-dom";
// import { useCart } from "../context/CartContext";

// export default function Cart() {
//   const navigate = useNavigate();
//   const { cart } = useCart();

//   const total = cart.reduce(
//     (sum, item) => sum + item.price * item.qty,
//     0
//   );

//   return (
//     <div style={{ padding: "30px" }}>
//       <h2>🛒 Your Cart</h2>

//       {cart.length === 0 ? (
//         <p>No items added.</p>
//       ) : (
//         <>
//           {cart.map((item, index) => (
//             <div key={index} style={box}>
//               <h4>{item.name}</h4>
//               <p>Price: ₹{item.price}</p>
//               <p>Quantity: {item.qty}</p>
//               <p>Subtotal: ₹{item.price * item.qty}</p>
//             </div>
//           ))}

//           <h3>Total: ₹{total}</h3>

//           <button onClick={() => navigate("/payment")} style={btn}>
//             Proceed to Payment
//           </button>
//         </>
//       )}
//     </div>
//   );
// }

// const box = {
//   border: "1px solid #ccc",
//   padding: "15px",
//   marginBottom: "10px",
//   borderRadius: "8px",
// };

// const btn = {
//   padding: "10px 20px",
//   background: "#1976d2",
//   color: "#fff",
//   border: "none",
//   borderRadius: "8px",
//   cursor: "pointer",
// };
import { useState } from "react";
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

export default function Cart() {
  const { cart, removeFromCart } = useCart();
  const navigate = useNavigate();

  const [delivery, setDelivery] = useState("pickup");
  const [otp, setOtp] = useState("");
  const [verified, setVerified] = useState(false);

  const DELIVERY_CHARGE = 30;

  const total = cart.reduce(
    (sum, i) => sum + i.price * i.quantity,
    0
  );

  const finalAmount =
    delivery === "home" ? total + DELIVERY_CHARGE : total;

  const verifyOtp = () => {
    if (otp === "123456") {
      setVerified(true);
      alert("OTP Verified");
    } else {
      alert("Invalid OTP (use 123456)");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>🛒 Cart</h2>

      {cart.length === 0 && <p>Cart is empty</p>}

      {cart.map((i) => (
        <div key={i.id}>
          {i.name} × {i.quantity} = ₹{i.price * i.quantity}
          <button onClick={() => removeFromCart(i.id)}>
            ❌
          </button>
        </div>
      ))}

      <hr />

      <h3>Delivery Option</h3>

      <label>
        <input
          type="radio"
          checked={delivery === "pickup"}
          onChange={() => setDelivery("pickup")}
        />
        Pickup (Free)
      </label>

      <br />

      <label>
        <input
          type="radio"
          checked={delivery === "home"}
          onChange={() => setDelivery("home")}
        />
        Home Delivery (₹30)
      </label>

      {delivery === "home" && !verified && (
        <>
          <input
            placeholder="Enter OTP"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            style={{ marginTop: "10px" }}
          />
          <br />
          <button onClick={verifyOtp}>
            Verify OTP
          </button>
        </>
      )}

      <h3>Total: ₹{finalAmount}</h3>

      {(delivery === "pickup" || verified) && (
        <button
          onClick={() => {
            const orderData = {
              id: "ORD" + Date.now(),
              finalAmount,
              delivery,
              items: cart,
              date: new Date().toLocaleString(),
            };

            localStorage.setItem(
              "currentOrder",
              JSON.stringify(orderData)
            );

            navigate("/payment");
          }}
        >
          Proceed to Payment
        </button>
      )}

      <br /><br />

      <button onClick={() => navigate("/products")}>
        ⬅ Back to Products
      </button>
    </div>
  );
}
