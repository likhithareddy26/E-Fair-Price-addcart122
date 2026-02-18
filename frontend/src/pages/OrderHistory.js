// import { useNavigate } from "react-router-dom";

// export default function OrderHistory() {
//   const navigate = useNavigate();
//   const history =
//     JSON.parse(localStorage.getItem("orderHistory")) || [];

//   return (
//     <div style={{ padding: "20px" }}>
//       <h2>📜 Order History</h2>

//       {history.length === 0 && <p>No orders yet</p>}

//       {history.map((o, index) => (
//         <div
//           key={index}
//           style={{
//             background: "#fff",
//             padding: "15px",
//             marginBottom: "10px",
//             borderRadius: "10px",
//             boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
//           }}
//         >
//           <p><b>Order ID:</b> {o.id}</p>
//           <p><b>Amount:</b> ₹{o.finalAmount}</p>
//           <p><b>Date:</b> {o.paidAt}</p>
//           <p>
//             {o.delivery === "pickup"
//               ? "Pickup (9–5)"
//               : "Delivery (11–4)"}
//           </p>
//         </div>
//       ))}

//       <button onClick={() => navigate("/products")}>
//         Back to Products
//       </button>
//     </div>
//   );
// }
import { useNavigate } from "react-router-dom";

export default function OrderHistory() {
  const navigate = useNavigate();
  const history =
    JSON.parse(localStorage.getItem("orderHistory")) || [];

  return (
    <div style={{ padding: "20px" }}>
      <h2>📜 Order History</h2>

      {history.length === 0 && <p>No orders yet</p>}

      {history.map((o, index) => (
        <div key={index} style={{
          border: "1px solid #ccc",
          padding: "10px",
          marginBottom: "10px",
          borderRadius: "8px"
        }}>
          <p><b>Order ID:</b> {o.id}</p>
          <p><b>Order Date:</b> {o.date}</p>
          <p><b>Payment Time:</b> {o.paidAt}</p>
          <p><b>Amount:</b> ₹{o.finalAmount}</p>
          <p>
            {o.delivery === "pickup"
              ? "Pickup (9–5)"
              : "Delivery (11–4)"}
          </p>
        </div>
      ))}

      <button onClick={() => navigate("/products")}>
        Back to Products
      </button>
    </div>
  );
}
