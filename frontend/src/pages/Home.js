// import { useNavigate } from "react-router-dom";

// export default function Home() {
//   const navigate = useNavigate();

//   const hour = new Date().getHours();
//   const isOpen = hour >= 9 && hour < 17;

//   return (
//     <div style={page}>
//       <div style={card}>
//         <h2>🏠 Ration Shop</h2>

//         {/* SHOP STATUS (INFO ONLY) */}
//         <div
//           style={{
//             padding: "10px",
//             borderRadius: "8px",
//             color: "#fff",
//             background: isOpen ? "#2e7d32" : "#c62828",
//           }}
//         >
//           {isOpen ? "🟢 Shop Open" : "🔴 Shop Closed"}
//           <br />
//           Timings: 9:00 AM – 5:00 PM
//         </div>

//         {/* INFO MESSAGE */}
//         {!isOpen && (
//           <p style={{ fontSize: "13px", marginTop: "10px" }}>
//             🛒 Online ordering available.<br />
//             🚚 Delivery will be done next day morning.
//           </p>
//         )}

//         {/* ✅ ALWAYS ENABLED */}
//         <button
//           onClick={() => navigate("/products")}
//           style={btn}
//         >
//           Go to Products →
//         </button>
//       </div>
//     </div>
//   );
// }

// const page = {
//   height: "100vh",
//   display: "flex",
//   justifyContent: "center",
//   alignItems: "center",
//   background: "#eef5ff",
// };

// const card = {
//   background: "#fff",
//   padding: "30px",
//   width: "320px",
//   borderRadius: "12px",
//   textAlign: "center",
//   boxShadow: "0 10px 25px rgba(0,0,0,0.15)",
// };

// const btn = {
//   width: "100%",
//   padding: "12px",
//   marginTop: "15px",
//   background: "#1976d2",
//   color: "#fff",
//   border: "none",
//   borderRadius: "6px",
//   cursor: "pointer",
// };
import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  const hour = new Date().getHours();
  const shopOpen = hour >= 9 && hour < 17;

  return (
    <div style={page}>
      <div style={card}>
        <h2>🏛 Ration Shop Dashboard</h2>

        <p>
          Shop Status:
          <span style={{
            color: shopOpen ? "green" : "red",
            fontWeight: "bold",
            marginLeft: "5px"
          }}>
            {shopOpen ? "OPEN" : "CLOSED"}
          </span>
        </p>

        <p>Shop Timings: 9 AM – 5 PM</p>

        <button
          style={btn}
          onClick={() => navigate("/products")}
        >
          Go to Products
        </button>
      </div>
    </div>
  );
}

const page = {
  minHeight: "100vh",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  background: "#f1f3f6",
};

const card = {
  background: "#fff",
  padding: "40px",
  borderRadius: "14px",
  textAlign: "center",
  boxShadow: "0 8px 20px rgba(0,0,0,0.15)",
};

const btn = {
  padding: "12px 20px",
  marginTop: "15px",
  border: "none",
  borderRadius: "8px",
  background: "#1976d2",
  color: "#fff",
  cursor: "pointer",
};
