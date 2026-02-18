// // // import { useEffect, useState } from "react";
// // // import { useCart } from "../context/CartContext";
// // // import { useNavigate } from "react-router-dom";

// // // export default function Products() {
// // //   const navigate = useNavigate();
  
// // //   const [products, setProducts] = useState([]);

// // //   // ✅ MONTHLY LOCK (INSIDE COMPONENT)
// // //   const currentMonth = new Date().toISOString().slice(0, 7);
// // //   const lastOrderMonth = localStorage.getItem("lastOrderMonth");
// // //   const locked = lastOrderMonth === currentMonth;
// // //   const {
// // //   cart,
// // //   increaseQty,
// // //   decreaseQty,
// // //   usedQty,
// // //   TOTAL_QUOTA,
// // //   cardType,
// // //   familyMembers,
// // // } = useCart();


// // //   useEffect(() => {
// // //     fetch("http://localhost:5000/api/products")
// // //       .then((res) => res.json())
// // //       .then((data) => setProducts(data));
// // //   }, []);

// // //   const getQty = (id) =>
// // //     cart.find((i) => i.id === id)?.quantity || 0;

// // //   return (
// // //     <div style={page}>
// // //       {/* 🔝 TOP BAR */}
// // //       <div style={topBar}>
// // //         <h3>Products</h3>
// // //         <button onClick={() => navigate("/cart")}>🛒 Cart</button>
// // //       </div>

// // //       {/* 🚫 MONTHLY LOCK MESSAGE */}
// // //       {locked && (
// // //         <div style={lockMsg}>
// // //           ❌ Monthly quota already used.<br />
// // //           You can order again next month.
// // //         </div>
// // //       )}
      

// // //       {/* 🛍️ PRODUCT GRID */}
// // //       <div style={grid}>
// // //         {products.map((p) => {
// // //           const qty = getQty(p.id);

// // //           return (
// // //             <div key={p.id} style={card}>
// // //               {/* IMAGE */}
// // //               <img src={p.image} alt={p.name} style={img} />

// // //               {/* NAME */}
// // //               <div style={name}>{p.name}</div>

// // //               {/* PRICE */}
// // //               <div style={price}>
// // //                 ₹{p.price} / {p.unit}
// // //               </div>

// // //               {/* ADD / + - */}
// // //               {qty === 0 ? (
// // //                 <button
// // //                   style={{
// // //                     ...addBtn,
// // //                     opacity: locked ? 0.5 : 1,
// // //                   }}
// // //                   disabled={locked}
// // //                   onClick={() => increaseQty(p)}
// // //                 >
// // //                   Add +
// // //                 </button>
// // //               ) : (
// // //                 <div style={qtyBox}>
// // //                   <button
// // //                     disabled={locked}
// // //                     onClick={() => decreaseQty(p.id)}
// // //                   >
// // //                     −
// // //                   </button>

// // //                   <span>{qty}</span>

// // //                   <button
// // //                     disabled={locked}
// // //                     onClick={() => increaseQty(p)}
// // //                   >
// // //                     +
// // //                   </button>
// // //                 </div>
// // //               )}
// // //             </div>
// // //           );
// // //         })}
// // //       </div>
// // //     </div>
// // //   );
// // // }

// // // /* ---------- STYLES ---------- */

// // // const page = {
// // //   background: "#f1f3f6",
// // //   minHeight: "100vh",
// // //   padding: "10px",
// // // };

// // // const topBar = {
// // //   display: "flex",
// // //   justifyContent: "space-between",
// // //   alignItems: "center",
// // //   marginBottom: "10px",
// // // };

// // // const lockMsg = {
// // //   background: "#ffebee",
// // //   color: "#c62828",
// // //   padding: "10px",
// // //   borderRadius: "8px",
// // //   marginBottom: "10px",
// // //   textAlign: "center",
// // //   fontSize: "14px",
// // // };

// // // const grid = {
// // //   display: "grid",
// // //   gridTemplateColumns: "repeat(2, 1fr)", // ✅ 2 per row
// // //   gap: "12px",
// // // };

// // // const card = {
// // //   background: "#fff",
// // //   borderRadius: "12px",
// // //   padding: "10px",
// // //   boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
// // //   textAlign: "center",
// // // };

// // // const img = {
// // //   width: "100%",
// // //   height: "120px",
// // //   objectFit: "contain",
// // // };

// // // const name = {
// // //   fontSize: "14px",
// // //   marginTop: "6px",
// // // };

// // // const price = {
// // //   fontSize: "15px",
// // //   fontWeight: "bold",
// // //   color: "#2e7d32",
// // //   marginBottom: "8px",
// // // };

// // // const addBtn = {
// // //   width: "100%",
// // //   padding: "8px",
// // //   borderRadius: "20px",
// // //   border: "1px solid #0c5273",
// // //   background: "#fff",
// // //   color: "#0c5273",
// // //   fontWeight: "bold",
// // // };

// // // const qtyBox = {
// // //   display: "flex",
// // //   justifyContent: "space-between",
// // //   alignItems: "center",
// // //   border: "1px solid #0c5273",
// // //   borderRadius: "20px",
// // //   padding: "6px 12px",
// // // };
// // import { useEffect, useState } from "react";
// // import { useCart } from "../context/CartContext";
// // import { useNavigate } from "react-router-dom";

// // export default function Products() {
// //   const navigate = useNavigate();

// //   const {
// //     cart,
// //     increaseQty,
// //     decreaseQty,
// //     usedQty,
// //     TOTAL_QUOTA,
// //     cardType,
// //     familyMembers,
// //   } = useCart();
// //   const remaining = TOTAL_QUOTA - usedQty;
// // const percent = (usedQty / TOTAL_QUOTA) * 100;


// //   const [products, setProducts] = useState([]);


// //   // 🔒 MONTH LOCK
// //   const currentMonth = new Date().toISOString().slice(0, 7);
// //   const lastOrderMonth = localStorage.getItem("lastOrderMonth");
// //   const locked = lastOrderMonth === currentMonth;

// //   useEffect(() => {
// //     fetch("http://localhost:5000/api/products")
// //       .then((res) => res.json())
// //       .then((data) => setProducts(data))
// //       .catch(() => setProducts([]));
// //   }, []);

// //   const getQty = (id) =>
// //     cart.find((i) => i.id === id)?.quantity || 0;

// //   return (
// //     <div style={page}>
// //       {/* TOP BAR */}
// //       <div style={topBar}>
// //         <h3>🛍 Products</h3>
// //         <button style={cartBtn} onClick={() => navigate("/cart")}>
// //           🛒 Cart
// //         </button>
// //       </div>
      

// //       {/* CARD TYPE INFO */}
// //       <div style={infoBox}>
// //         <p><b>Card Type:</b> {cardType}</p>
// //         <p><b>Family Members:</b> {familyMembers}</p>
// //         <p><b>Total Monthly Quota:</b> {TOTAL_QUOTA} kg</p>
// //         <p><b>Used:</b> {usedQty} kg</p>
// //         <p><b>Remaining:</b> {TOTAL_QUOTA - usedQty} kg</p>
// //       </div>

// //       {/* MONTHLY LOCK */}
// //       {locked && (
// //         <div style={lockMsg}>
// //           ❌ Monthly quota already used.
// //           <br />
// //           You can order again next month.
// //         </div>
// //       )}

// //       {/* PRODUCT GRID */}
// //       <div style={grid}>
// //         {products.map((p) => {
// //           const qty = getQty(p.id);
// //           const remaining = TOTAL_QUOTA - usedQty;

// //           return (
// //             <div key={p.id} style={card}>
// //               <img src={p.image} alt={p.name} style={img} />

// //               <div style={name}>{p.name}</div>

// //               <div style={price}>
// //                 ₹{p.price} / {p.unit}
// //               </div>

// //               {qty === 0 ? (
// //                 <button
// //                   style={addBtn}
// //                   disabled={locked || remaining <= 0}
// //                   onClick={() => increaseQty(p)}
// //                 >
// //                   Add +
// //                 </button>
// //               ) : (
// //                 <div style={qtyBox}>
// //                   <button
// //                     disabled={locked}
// //                     onClick={() => decreaseQty(p.id)}
// //                   >
// //                     −
// //                   </button>

// //                   <span>{qty}</span>

// //                   <button
// //                     disabled={locked || remaining <= 0}
// //                     onClick={() => increaseQty(p)}
// //                   >
// //                     +
// //                   </button>
// //                 </div>
// //               )}
// //             </div>
// //           );
// //         })}
// //       </div>
// //     </div>
// //   );
// // }

// // /* ---------- STYLES ---------- */

// // const page = {
// //   background: "#f1f3f6",
// //   minHeight: "100vh",
// //   padding: "12px",
// // };

// // const topBar = {
// //   display: "flex",
// //   justifyContent: "space-between",
// //   alignItems: "center",
// //   marginBottom: "12px",
// // };

// // const cartBtn = {
// //   padding: "8px 14px",
// //   borderRadius: "6px",
// //   border: "none",
// //   background: "#1976d2",
// //   color: "#fff",
// //   cursor: "pointer",
// // };

// // const infoBox = {
// //   background: "#fff",
// //   padding: "10px",
// //   borderRadius: "8px",
// //   marginBottom: "12px",
// //   fontSize: "14px",
// //   boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
// // };

// // const lockMsg = {
// //   background: "#ffebee",
// //   color: "#c62828",
// //   padding: "10px",
// //   borderRadius: "8px",
// //   marginBottom: "10px",
// //   textAlign: "center",
// //   fontSize: "14px",
// // };

// // const grid = {
// //   display: "grid",
// //   gridTemplateColumns: "repeat(2, 1fr)",
// //   gap: "12px",
// // };

// // const card = {
// //   background: "#fff",
// //   borderRadius: "12px",
// //   padding: "10px",
// //   boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
// //   textAlign: "center",
// // };

// // const img = {
// //   width: "100%",
// //   height: "120px",
// //   objectFit: "contain",
// // };

// // const name = {
// //   fontSize: "14px",
// //   marginTop: "6px",
// // };

// // const price = {
// //   fontSize: "15px",
// //   fontWeight: "bold",
// //   color: "#2e7d32",
// //   marginBottom: "8px",
// // };

// // const addBtn = {
// //   width: "100%",
// //   padding: "8px",
// //   borderRadius: "20px",
// //   border: "1px solid #0c5273",
// //   background: "#fff",
// //   color: "#0c5273",
// //   fontWeight: "bold",
// //   cursor: "pointer",
// // };

// // const qtyBox = {
// //   display: "flex",
// //   justifyContent: "space-between",
// //   alignItems: "center",
// //   border: "1px solid #0c5273",
// //   borderRadius: "20px",
// //   padding: "6px 12px",
// // };
// import { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { useCart } from "../context/CartContext";

// export default function Products() {
//   const navigate = useNavigate();
//   const { addToCart } = useCart();

//   const products = [
//     { id: 1, name: "Rice (PDS)", price: 1 },
//     { id: 2, name: "Wheat", price: 2 },
//     { id: 3, name: "Sugar", price: 13 },
//     { id: 4, name: "Toor Dal", price: 40 },
//     { id: 5, name: "Palm Oil", price: 25 },
//     { id: 6, name: "Salt", price: 3 },
//   ];

//   const [quantities, setQuantities] = useState({});

//   return (
//     <div style={{ padding: "30px" }}>
//       <h2>🏪 Ration Shop Products</h2>

//       <div style={grid}>
//         {products.map((p) => (
//           <div key={p.id} style={card}>
//             <h4>{p.name}</h4>
//             <p>₹{p.price}</p>

//             <input
//               type="number"
//               min="1"
//               value={quantities[p.id] || 1}
//               onChange={(e) =>
//                 setQuantities({
//                   ...quantities,
//                   [p.id]: Number(e.target.value),
//                 })
//               }
//             />

//             <button
//               onClick={() =>
//                 addToCart(p, quantities[p.id] || 1)
//               }
//             >
//               Add to Cart
//             </button>
//           </div>
//         ))}
//       </div>

//       <br />
//       <button onClick={() => navigate("/cart")}>
//         Go to Cart
//       </button>
//     </div>
//   );
// }

// const grid = {
//   display: "grid",
//   gridTemplateColumns: "repeat(3, 1fr)",
//   gap: "20px",
// };

// const card = {
//   padding: "20px",
//   border: "1px solid #ccc",
//   borderRadius: "10px",
//   textAlign: "center",
// };
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function Products() {
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const products = [
    {
      id: 1,
      name: "Rice (PDS)",
      price: 1,
      image: "https://cdn-icons-png.flaticon.com/512/1046/1046857.png",
    },
    {
      id: 2,
      name: "Wheat",
      price: 2,
      image: "https://cdn-icons-png.flaticon.com/512/2909/2909763.png",
    },
    {
      id: 3,
      name: "Sugar",
      price: 13,
      image: "https://cdn-icons-png.flaticon.com/512/3143/3143643.png",
    },
    {
      id: 4,
      name: "Toor Dal",
      price: 40,
      image: "https://cdn-icons-png.flaticon.com/512/751/751463.png",
    },
    {
      id: 5,
      name: "Palm Oil",
      price: 25,
      image: "https://cdn-icons-png.flaticon.com/512/3081/3081559.png",
    },
    {
      id: 6,
      name: "Iodized Salt",
      price: 3,
      image: "https://cdn-icons-png.flaticon.com/512/590/590685.png",
    },
  ];

  const [quantities, setQuantities] = useState({});

  return (
    <div style={{ padding: "30px", background: "#f5f5f5", minHeight: "100vh" }}>
      <h2 style={{ textAlign: "center", marginBottom: "30px" }}>
        🏪 Ration Shop Products
      </h2>

      <div style={grid}>
        {products.map((p) => (
          <div key={p.id} style={card}>
            <img src={p.image} alt={p.name} style={image} />

            <h4>{p.name}</h4>
            <p style={{ fontWeight: "bold", color: "#1976d2" }}>
              ₹{p.price}
            </p>

            {/* Quantity Buttons */}
            <div style={qtyContainer}>
              <button
                style={qtyBtn}
                onClick={() =>
                  setQuantities({
                    ...quantities,
                    [p.id]: Math.max((quantities[p.id] || 1) - 1, 1),
                  })
                }
              >
                -
              </button>

              <span style={qtyNumber}>
                {quantities[p.id] || 1}
              </span>

              <button
                style={qtyBtn}
                onClick={() =>
                  setQuantities({
                    ...quantities,
                    [p.id]: (quantities[p.id] || 1) + 1,
                  })
                }
              >
                +
              </button>
            </div>

            {/* Add to Cart */}
            <button
              style={addBtn}
              onClick={() =>
                addToCart(p, quantities[p.id] || 1)
              }
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>

      <div style={{ textAlign: "center", marginTop: "30px" }}>
        <button style={cartBtn} onClick={() => navigate("/cart")}>
          Go to Cart
        </button>
      </div>
    </div>
  );
}

/* -------- STYLES -------- */

const grid = {
  display: "grid",
  gridTemplateColumns: "repeat(3, 1fr)",
  gap: "20px",
};

const card = {
  background: "#fff",
  padding: "20px",
  borderRadius: "12px",
  boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
  textAlign: "center",
};

const image = {
  width: "80px",
  height: "80px",
  objectFit: "contain",
  marginBottom: "10px",
};

const qtyContainer = {
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  gap: "10px",
  margin: "10px 0",
};

const qtyBtn = {
  padding: "5px 12px",
  fontSize: "16px",
  borderRadius: "6px",
  border: "1px solid #ccc",
  cursor: "pointer",
  background: "#fff",
};

const qtyNumber = {
  fontSize: "16px",
  minWidth: "20px",
};

const addBtn = {
  width: "100%",
  padding: "8px",
  background: "#1976d2",
  color: "#fff",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer",
  marginTop: "10px",
};

const cartBtn = {
  padding: "10px 20px",
  background: "#ff5722",
  color: "#fff",
  border: "none",
  borderRadius: "8px",
  cursor: "pointer",
};
