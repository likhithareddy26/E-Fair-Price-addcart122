// // import { useNavigate } from "react-router-dom";
// // import { QRCodeCanvas } from "qrcode.react";

// // export default function OrderSuccess() {
// //   const navigate = useNavigate();

// //   const saved = localStorage.getItem("currentOrder");
// //   const order = saved ? JSON.parse(saved) : null;

// //   if (!order) {
// //     return <h2>No order found</h2>;
// //   }

// //   const timing =
// //     order.delivery === "pickup"
// //       ? "Pickup between 9 AM – 5 PM"
// //       : "Delivery between 11 AM – 4 PM";

// //   return (
// //     <div style={{ textAlign: "center", marginTop: "40px" }}>
// //       <h2>🎉 Order Confirmed</h2>

// //       <p><b>Order ID:</b> {order.id}</p>
// //       <p><b>Amount Paid:</b> ₹{order.finalAmount}</p>
// //       <p><b>Paid At:</b> {order.paidAt}</p>
// //       <p>{timing}</p>

// //       <QRCodeCanvas
// //         value={JSON.stringify(order)}
// //         size={180}
// //       />

// //       <br /><br />

// //       <button onClick={() => navigate("/history")}>
// //         Order History
// //       </button>
// //     </div>
// //   );
// // }
// import { useNavigate } from "react-router-dom";
// import { QRCodeCanvas } from "qrcode.react";

// export default function OrderSuccess() {
//   const navigate = useNavigate();
//   const saved = localStorage.getItem("currentOrder");
//   const order = saved ? JSON.parse(saved) : null;

//   if (!order) return <h2>No order found</h2>;

//   const timing =
//     order.delivery === "pickup"
//       ? "📍 Pickup between 9 AM – 5 PM"
//       : "🚚 Delivery between 11 AM – 4 PM";

//   return (
//     <div style={{ textAlign: "center", marginTop: "40px" }}>
//       <h2>🎉 Order Confirmed</h2>

//       <p><b>Order ID:</b> {order.id}</p>
//       <p><b>Order Date:</b> {order.date}</p>
//       <p><b>Payment Time:</b> {order.paidAt}</p>
//       <p><b>Amount Paid:</b> ₹{order.finalAmount}</p>
//       <p>{timing}</p>

//       <QRCodeCanvas
//         value={JSON.stringify(order)}
//         size={180}
//       />

//       <br /><br />

//       <button onClick={() => navigate("/history")}>
//         View Order History
//       </button>
//     </div>
//   );
// }
import { useNavigate } from "react-router-dom";

export default function Success() {
  const navigate = useNavigate();
  const orderTime = localStorage.getItem("orderTime");

  const handleLogout = () => {
    navigate("/");
  };

  return (
    <div style={{ padding: "40px", textAlign: "center" }}>
      <h2>✅ Order Successful!</h2>
      <p>Order Date & Time:</p>
      <h3>{orderTime}</h3>

      <button onClick={handleLogout} style={btn}>
        Logout
      </button>
    </div>
  );
}

const btn = {
  marginTop: "20px",
  padding: "10px 20px",
  background: "#1976d2",
  color: "#fff",
  border: "none",
  borderRadius: "8px",
  cursor: "pointer",
};
