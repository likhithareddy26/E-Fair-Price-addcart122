
const express = require("express");
const cors = require("cors");
const app = express();

app.use(cors());


app.get("/api/products", (req, res) => {
  res.json([
    { id: 1, name: "Rice", price: 1, unit: "kg", image: "/images/rice.jpg" },
    { id: 2, name: "Wheat", price: 7, unit: "kg", image: "/images/wheat.jpg" },
    { id: 3, name: "Sugar", price: 13.5, unit: "kg", image: "/images/sugar.jpg" },
    { id: 4, name: "Salt", price: 5, unit: "kg", image: "/images/salt.jpg" },
    { id: 5, name: "Kerosene Oil", price: 23, unit: "liter", image: "/images/kerosene.jpg" },
    { id: 6, name: "Toor Dal", price: 60, unit: "kg", image: "/images/toor-dal.jpg" },
    { id: 7, name: "Palm Oil", price: 25, unit: "liter", image: "/images/palm-oil.jpg" },
    { id: 8, name: "Ragi", price: 3, unit: "kg", image: "/images/ragi.jpg" },
    { id: 9, name: "Maize", price: 4, unit: "kg", image: "/images/maize.jpg" }
  ]);
});




app.listen(5000, () => console.log("Backend running on port 5000"));
