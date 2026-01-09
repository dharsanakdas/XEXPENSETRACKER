export default function ExpenseList({ expenses, onDelete }) {
  return (
    <div>
      <h3>Expense History</h3>
      {expenses.map((e) => (
        <div key={e.id}>
          <span>{e.title} - ₹{e.price}</span>
          <button onClick={() => onDelete(e.id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}
