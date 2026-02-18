// // // // // // // import { createContext, useContext, useState } from "react";

// // // // // // // const CartContext = createContext();

// // // // // // // export function CartProvider({ children }) {
// // // // // // //   const [cart, setCart] = useState([]);

// // // // // // //   const cardType = localStorage.getItem("cardType") || "PHH";
// // // // // // //   const familyMembers =
// // // // // // //     Number(localStorage.getItem("familyMembers")) || 1;

// // // // // // //   const ALLOTMENT = {
// // // // // // //     PHH: 5,   // per member
// // // // // // //     AAY: 35,  // fixed
// // // // // // //     APL: 10,
// // // // // // //     BPL: 10,
// // // // // // //     AY: 10,
// // // // // // //   };

// // // // // // //   const TOTAL_QUOTA =
// // // // // // //     cardType === "PHH"
// // // // // // //       ? ALLOTMENT.PHH * familyMembers
// // // // // // //       : ALLOTMENT[cardType];

// // // // // // //   const usedQty = cart.reduce(
// // // // // // //     (sum, i) => sum + i.quantity,
// // // // // // //     0
// // // // // // //   );

// // // // // // //   const increaseQty = (product) => {
// // // // // // //     if (usedQty >= TOTAL_QUOTA) return;

// // // // // // //     setCart((prev) => {
// // // // // // //       const found = prev.find(
// // // // // // //         (i) => i.id === product.id
// // // // // // //       );

// // // // // // //       if (found) {
// // // // // // //         return prev.map((i) =>
// // // // // // //           i.id === product.id
// // // // // // //             ? { ...i, quantity: i.quantity + 1 }
// // // // // // //             : i
// // // // // // //         );
// // // // // // //       }

// // // // // // //       return [...prev, { ...product, quantity: 1 }];
// // // // // // //     });
// // // // // // //   };

// // // // // // //   const decreaseQty = (id) => {
// // // // // // //     setCart((prev) =>
// // // // // // //       prev
// // // // // // //         .map((i) =>
// // // // // // //           i.id === id
// // // // // // //             ? { ...i, quantity: i.quantity - 1 }
// // // // // // //             : i
// // // // // // //         )
// // // // // // //         .filter((i) => i.quantity > 0)
// // // // // // //     );
// // // // // // //   };

// // // // // // //   const removeFromCart = (id) => {
// // // // // // //     setCart((prev) =>
// // // // // // //       prev.filter((i) => i.id !== id)
// // // // // // //     );
// // // // // // //   };

// // // // // // //   return (
// // // // // // //     <CartContext.Provider
// // // // // // //       value={{
// // // // // // //         cart,
// // // // // // //         increaseQty,
// // // // // // //         decreaseQty,
// // // // // // //         removeFromCart,
// // // // // // //         usedQty,
// // // // // // //         TOTAL_QUOTA,
// // // // // // //         cardType,
// // // // // // //         familyMembers,
// // // // // // //       }}
// // // // // // //     >
// // // // // // //       {children}
// // // // // // //     </CartContext.Provider>
// // // // // // //   );
// // // // // // // }

// // // // // // // export function useCart() {
// // // // // // //   return useContext(CartContext);
// // // // // // // }
// // // // // // import { createContext, useContext, useState } from "react";

// // // // // // const CartContext = createContext();

// // // // // // export function CartProvider({ children }) {
// // // // // //   const [cart, setCart] = useState([]);
// // // // // //   const [cardType, setCardType] = useState("PHH");

// // // // // //   // ✅ Fixed quota based only on card type
// // // // // //   const getQuota = () => {
// // // // // //     switch (cardType) {
// // // // // //       case "PHH":
// // // // // //         return 20; // Fixed 20kg
// // // // // //       case "AAY":
// // // // // //         return 35;
// // // // // //       case "APL":
// // // // // //         return 20;
// // // // // //       case "BPL":
// // // // // //         return 20;
// // // // // //       default:
// // // // // //         return 10;
// // // // // //     }
// // // // // //   };

// // // // // //   const TOTAL_QUOTA = getQuota();

// // // // // //   const usedQty = cart.reduce(
// // // // // //     (sum, item) => sum + item.quantity,
// // // // // //     0
// // // // // //   );

// // // // // //   const increaseQty = (product) => {
// // // // // //     if (usedQty >= TOTAL_QUOTA) return;

// // // // // //     setCart((prev) => {
// // // // // //       const exist = prev.find((i) => i.id === product.id);

// // // // // //       if (exist) {
// // // // // //         return prev.map((i) =>
// // // // // //           i.id === product.id
// // // // // //             ? { ...i, quantity: i.quantity + 1 }
// // // // // //             : i
// // // // // //         );
// // // // // //       } else {
// // // // // //         return [...prev, { ...product, quantity: 1 }];
// // // // // //       }
// // // // // //     });
// // // // // //   };

// // // // // //   const decreaseQty = (id) => {
// // // // // //     setCart((prev) =>
// // // // // //       prev
// // // // // //         .map((i) =>
// // // // // //           i.id === id
// // // // // //             ? { ...i, quantity: i.quantity - 1 }
// // // // // //             : i
// // // // // //         )
// // // // // //         .filter((i) => i.quantity > 0)
// // // // // //     );
// // // // // //   };

// // // // // //   const removeFromCart = (id) => {
// // // // // //     setCart((prev) => prev.filter((i) => i.id !== id));
// // // // // //   };

// // // // // //   return (
// // // // // //     <CartContext.Provider
// // // // // //       value={{
// // // // // //         cart,
// // // // // //         increaseQty,
// // // // // //         decreaseQty,
// // // // // //         removeFromCart,
// // // // // //         cardType,
// // // // // //         setCardType,
// // // // // //         TOTAL_QUOTA,
// // // // // //         usedQty,
// // // // // //       }}
// // // // // //     >
// // // // // //       {children}
// // // // // //     </CartContext.Provider>
// // // // // //   );
// // // // // // }

// // // // // // export const useCart = () => useContext(CartContext);
// // // // // import { createContext, useContext, useState } from "react";

// // // // // const CartContext = createContext();

// // // // // export const CartProvider = ({ children }) => {
// // // // //   const [cart, setCart] = useState([]);
// // // // //   const [cardType, setCardType] = useState("PHH");

// // // // //   const TOTAL_QUOTA = 20;

// // // // //   const usedQty = cart.reduce(
// // // // //     (sum, item) => sum + item.quantity,
// // // // //     0
// // // // //   );

// // // // //   const increaseQty = (product) => {
// // // // //     setCart((prev) => {
// // // // //       const exist = prev.find((i) => i.id === product.id);

// // // // //       if (exist) {
// // // // //         return prev.map((i) =>
// // // // //           i.id === product.id
// // // // //             ? { ...i, quantity: i.quantity + 1 }
// // // // //             : i
// // // // //         );
// // // // //       } else {
// // // // //         return [...prev, { ...product, quantity: 1 }];
// // // // //       }
// // // // //     });
// // // // //   };

// // // // //   const decreaseQty = (id) => {
// // // // //     setCart((prev) =>
// // // // //       prev
// // // // //         .map((i) =>
// // // // //           i.id === id
// // // // //             ? { ...i, quantity: i.quantity - 1 }
// // // // //             : i
// // // // //         )
// // // // //         .filter((i) => i.quantity > 0)
// // // // //     );
// // // // //   };

// // // // //   const removeFromCart = (id) => {
// // // // //     setCart((prev) => prev.filter((i) => i.id !== id));
// // // // //   };

// // // // //   return (
// // // // //     <CartContext.Provider
// // // // //       value={{
// // // // //         cart,
// // // // //         increaseQty,
// // // // //         decreaseQty,
// // // // //         removeFromCart,
// // // // //         cardType,
// // // // //         setCardType,
// // // // //         TOTAL_QUOTA,
// // // // //         usedQty,
// // // // //       }}
// // // // //     >
// // // // //       {children}
// // // // //     </CartContext.Provider>
// // // // //   );
// // // // // };

// // // // // export const useCart = () => useContext(CartContext);
// // // // import { createContext, useContext, useState } from "react";

// // // // const CartContext = createContext();

// // // // export function CartProvider({ children }) {
// // // //   const [cart, setCart] = useState([]);

// // // //   const addToCart = (product, qty) => {
// // // //     setCart((prev) => [...prev, { ...product, qty }]);
// // // //   };

// // // //   return (
// // // //     <CartContext.Provider value={{ cart, addToCart }}>
// // // //       {children}
// // // //     </CartContext.Provider>
// // // //   );
// // // // }

// // // // export function useCart() {
// // // //   return useContext(CartContext);
// // // // }
// // // import { createContext, useContext, useState } from "react";

// // // const CartContext = createContext();

// // // export function CartProvider({ children }) {
// // //   const [cart, setCart] = useState([]);

// // //   const addToCart = (product, qty) => {
// // //     setCart((prev) => [...prev, { ...product, qty }]);
// // //   };

// // //   const clearCart = () => {
// // //     setCart([]);
// // //   };

// // //   return (
// // //     <CartContext.Provider value={{ cart, addToCart, clearCart }}>
// // //       {children}
// // //     </CartContext.Provider>
// // //   );
// // // }

// // // export function useCart() {
// // //   return useContext(CartContext);
// // // }
// // import { createContext, useContext, useState } from "react";

// // const CartContext = createContext();

// // export function CartProvider({ children }) {
// //   const [cart, setCart] = useState([]);

// //   const addToCart = (product, qty) => {
// //     setCart((prev) => [...prev, { ...product, qty }]);
// //   };

// //   const clearCart = () => {
// //     setCart([]);
// //   };

// //   return (
// //     <CartContext.Provider value={{ cart, addToCart, clearCart }}>
// //       {children}
// //     </CartContext.Provider>
// //   );
// // }

// // export function useCart() {
// //   return useContext(CartContext);
// // }
// import { createContext, useContext, useState } from "react";

// const CartContext = createContext();

// export function CartProvider({ children }) {
//   const [cart, setCart] = useState([]);

//   const addToCart = (product, qty) => {
//     setCart((prevCart) => {
//       const existingItem = prevCart.find(
//         (item) => item.id === product.id
//       );

//       // If product already exists → increase quantity
//       if (existingItem) {
//         return prevCart.map((item) =>
//           item.id === product.id
//             ? { ...item, qty: item.qty + qty }
//             : item
//         );
//       }

//       // If new product → add normally
//       return [...prevCart, { ...product, qty }];
//     });
//   };

//   const clearCart = () => {
//     setCart([]);
//   };

//   return (
//     <CartContext.Provider value={{ cart, addToCart, clearCart }}>
//       {children}
    
//       {children}
//     </CartContext.Provider>
//   );
// }

// export function useCart() {
//   return useContext(CartContext);
// }
import { createContext, useContext, useState } from "react";

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);

  const addToCart = (product, qty) => {
    setCart((prevCart) => {
      const existing = prevCart.find(
        (item) => item.id === product.id
      );

      if (existing) {
        // Increase quantity if already exists
        return prevCart.map((item) =>
          item.id === product.id
            ? { ...item, qty: item.qty + qty }
            : item
        );
      } else {
        // Add new product
        return [...prevCart, { ...product, qty }];
      }
    });
  };

  const clearCart = () => {
    setCart([]);
  };

  return (
    <CartContext.Provider value={{ cart, addToCart, clearCart }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}
