// import { useState } from "react";
// import { useNavigate } from "react-router-dom";

// export default function Login() {
//   const navigate = useNavigate();
//   const [ration, setRation] = useState("");

//   const handleLogin = () => {
//     if (ration.length === 10) {
//       navigate("/products");
//     } else {
//       alert("Enter valid 10-digit Ration Card Number");
//     }
//   };

//   return (
//     <div style={page}>
//       <div style={card}>
//         <h2 style={{ marginBottom: "20px" }}>
//           🏛 E-Fair Price Distribution
//         </h2>

//         <input
//           type="text"
//           placeholder="Enter Ration Card Number"
//           value={ration}
//           maxLength={10}
//           onChange={(e) => setRation(e.target.value)}
//           style={input}
//         />

//         {/* Login Button at Bottom */}
//         <button style={button} onClick={handleLogin}>
//           Login
//         </button>
//       </div>

//       {/* ✨ Animation */}
//       <style>
//         {`
//           @keyframes fadeUp {
//             from {
//               opacity: 0;
//               transform: translateY(40px);
//             }
//             to {
//               opacity: 1;
//               transform: translateY(0);
//             }
//           }
//         `}
//       </style>
//     </div>
//   );
// }

// /* -------- STYLES -------- */

// const page = {
//   minHeight: "100vh",
//   display: "flex",
//   justifyContent: "center",
//   alignItems: "center",
//   background: "linear-gradient(135deg,#e3f2fd,#bbdefb)",
// };

// const card = {
//   background: "#fff",
//   padding: "40px",
//   width: "350px",
//   borderRadius: "16px",
//   textAlign: "center",
//   boxShadow: "0 10px 25px rgba(0,0,0,0.2)",
//   animation: "fadeUp 0.8s ease",
// };

// const input = {
//   width: "100%",
//   padding: "12px",
//   marginBottom: "30px",
//   borderRadius: "8px",
//   border: "1px solid #ccc",
//   fontSize: "16px",
// };

// const button = {
//   width: "100%",
//   padding: "12px",
//   borderRadius: "8px",
//   border: "none",
//   background: "#1976d2",
//   color: "#fff",
//   fontSize: "16px",
//   cursor: "pointer",
// };
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();
  const [ration, setRation] = useState("");

  const handleLogin = () => {
    if (ration.length !== 10) {
      alert("Enter valid 10-digit Ration Card Number");
      return;
    }

    let cardType = "";

    // Simple logic based on first letter
    const firstChar = ration.charAt(0).toUpperCase();

    if (firstChar === "B") {
      cardType = "BPL - White Card";
    } else if (firstChar === "A") {
      cardType = "APL - Pink Card";
    } else if (firstChar === "Y") {
      cardType = "AAY - Antyodaya Card";
    } else if (firstChar === "N") {
      cardType = "Annapurna Card";
    } else {
      cardType = "General Category";
    }

    // Save to localStorage
    localStorage.setItem("rationNumber", ration);
    localStorage.setItem("cardType", cardType);

    navigate("/products");
  };

  return (
    <div style={page}>
      <div style={card}>
        <h2 style={{ marginBottom: "20px" }}>
          🏛 E-Fair Price Distribution
        </h2>

        <input
          type="text"
          placeholder="Enter Ration Card Number"
          value={ration}
          maxLength={10}
          onChange={(e) => setRation(e.target.value)}
          style={input}
        />

        <button style={button} onClick={handleLogin}>
          Login
        </button>
      </div>

      <style>
        {`
          @keyframes fadeUp {
            from {
              opacity: 0;
              transform: translateY(40px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
        `}
      </style>
    </div>
  );
}

/* -------- STYLES -------- */

const page = {
  minHeight: "100vh",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  background: "linear-gradient(135deg,#e3f2fd,#bbdefb)",
};

const card = {
  background: "#fff",
  padding: "40px",
  width: "350px",
  borderRadius: "16px",
  textAlign: "center",
  boxShadow: "0 10px 25px rgba(0,0,0,0.2)",
  animation: "fadeUp 0.8s ease",
};

const input = {
  width: "100%",
  padding: "12px",
  marginBottom: "30px",
  borderRadius: "8px",
  border: "1px solid #ccc",
  fontSize: "16px",
};

const button = {
  width: "100%",
  padding: "12px",
  borderRadius: "8px",
  border: "none",
  background: "#1976d2",
  color: "#fff",
  fontSize: "16px",
  cursor: "pointer",
};
