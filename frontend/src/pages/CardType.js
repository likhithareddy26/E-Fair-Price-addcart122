import { useNavigate } from "react-router-dom";
import { useState } from "react";

export default function CardType() {
  const [cardType, setCardType] = useState("PHH");
  const navigate = useNavigate();

  const proceed = () => {
    localStorage.setItem("cardType", cardType);
    navigate("/otp");
  };

  return (
    <div style={page}>
      <div style={card}>
        <h2>Select Ration Card Type</h2>

        <select
          value={cardType}
          onChange={(e) => setCardType(e.target.value)}
          style={input}
        >
          <option value="PHH">PHH</option>
          <option value="AAY">AAY</option>
          <option value="APL">APL</option>
          <option value="BPL">BPL</option>
          <option value="AY">AY</option>
        </select>

        <button onClick={proceed} style={btn}>
          Continue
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
  padding: "30px",
  width: "320px",
  borderRadius: "12px",
  boxShadow: "0 10px 25px rgba(0,0,0,0.15)",
  textAlign: "center",
};

const input = {
  width: "100%",
  padding: "10px",
  marginBottom: "15px",
};

const btn = {
  width: "100%",
  padding: "10px",
  background: "#1976d2",
  color: "#fff",
  border: "none",
  borderRadius: "6px",
};
