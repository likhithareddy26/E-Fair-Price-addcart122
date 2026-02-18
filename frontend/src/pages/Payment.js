// // import { useNavigate } from "react-router-dom";
// // import { useState } from "react";

// // export default function Payment() {
// //   const navigate = useNavigate();
// //   const saved = localStorage.getItem("currentOrder");
// //   const order = saved ? JSON.parse(saved) : null;

// //   const [paid, setPaid] = useState(false);

// //   if (!order) {
// //     return <h2>No order found</h2>;
// //   }

// //   const handlePay = () => {
// //     const history =
// //       JSON.parse(localStorage.getItem("orderHistory")) || [];

// //     const updatedOrder = {
// //       ...order,
// //       paidAt: new Date().toLocaleString(),
// //     };

// //     history.push(updatedOrder);

// //     localStorage.setItem(
// //       "orderHistory",
// //       JSON.stringify(history)
// //     );

// //     localStorage.setItem(
// //       "currentOrder",
// //       JSON.stringify(updatedOrder)
// //     );

// //     // 🔒 MONTH LOCK
// //     localStorage.setItem(
// //       "lastOrderMonth",
// //       new Date().toISOString().slice(0, 7)
// //     );

// //     setPaid(true);

// //     setTimeout(() => {
// //       navigate("/success");
// //     }, 1000);
// //   };

// //   return (
// //     <div style={{ textAlign: "center", marginTop: "40px" }}>
// //       {!paid ? (
// //         <>
// //           <h2>💳 Payment</h2>
// //           <p><b>Order ID:</b> {order.id}</p>
// //           <p><b>Order Date:</b> {order.date}</p>
// //           <p><b>Amount:</b> ₹{order.finalAmount}</p>

// //           <button onClick={handlePay}>
// //             Pay Now
// //           </button>
// //         </>
// //       ) : (
// //         <h2 style={{ color: "green" }}>
// //           ✅ Payment Successful
// //         </h2>
// //       )}
// //     </div>
// //   );
// // }
// import { useNavigate } from "react-router-dom";
// import { useCart } from "../context/CartContext";

// export default function Payment() {
//   const navigate = useNavigate();
//   const { cart } = useCart();

//   const total = cart.reduce(
//     (sum, item) => sum + item.price * item.qty,
//     0
//   );

//   const handlePayment = () => {
//     const lastOrder = localStorage.getItem("lastOrderDate");
//     const now = new Date();
//     const currentMonth = now.getMonth();
//     const currentYear = now.getFullYear();

//     if (lastOrder) {
//       const lastDate = new Date(lastOrder);
//       if (
//         lastDate.getMonth() === currentMonth &&
//         lastDate.getFullYear() === currentYear
//       ) {
//         alert("❌ You can order only once per month.");
//         return;
//       }
//     }

//     localStorage.setItem("lastOrderDate", now.toString());
//     localStorage.setItem("orderTime", now.toLocaleString());

//     navigate("/success");
//   };

//   return (
//     <div style={{ padding: "30px" }}>
//       <h2>💳 Payment</h2>
//       <h3>Total Amount: ₹{total}</h3>

//       <button onClick={handlePayment} style={btn}>
//         Confirm Payment
//       </button>
//     </div>
//   );
// }

// const btn = {
//   padding: "12px 20px",
//   background: "green",
//   color: "#fff",
//   border: "none",
//   borderRadius: "8px",
//   cursor: "pointer",
// };
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function Payment() {
  const navigate = useNavigate();
  const { clearCart } = useCart();

  const handlePayment = () => {
    const lastOrder = localStorage.getItem("lastOrder");
    const now = new Date();

    if (lastOrder) {
      const old = new Date(lastOrder);
      if (
        old.getMonth() === now.getMonth() &&
        old.getFullYear() === now.getFullYear()
      ) {
        alert("Only one order allowed per month!");
        return;
      }
    }

    localStorage.setItem("lastOrder", now);
    localStorage.setItem("orderTime", now.toLocaleString());

    clearCart();
    navigate("/success");
  };

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h2>💳 Payment</h2>
      <button onClick={handlePayment}>
        Confirm Order
      </button>
    </div>
  );
}
