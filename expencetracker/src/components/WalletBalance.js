export default function WalletBalance({ balance }) {
  return (

    <div style={{ width: "300px", backgroundColor: "rgba(62, 60, 60, 1)" , padding: "10px", borderRadius: "8px" ,height:"90%"}}>
    <h2>Wallet Balance: ₹{balance.toFixed(2)}</h2>
    </div>
  );
}
