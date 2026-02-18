export default function History() {
  const orders = JSON.parse(localStorage.getItem("orderHistory")) || [];

  return (
    <div style={{ padding:"30px" }}>
      <h2>Previous Orders</h2>
      {orders.length===0 && <p>No orders</p>}
      {orders.map((o,i)=>(
        <div key={i}>
          {o.id} – ₹{o.final} – {o.date}
        </div>
      ))}
    </div>
  );
}
