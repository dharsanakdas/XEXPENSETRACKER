export default function ExpenseTrends({ expenses }) {
  const categories = ["Food", "Entertainment", "Travel"];

  const data = categories.map((cat) => {
    const amount = expenses
      .filter((e) => e.category === cat)
      .reduce((sum, e) => sum + e.price, 0);

    return { category: cat, amount };
  });

  const max = Math.max(...data.map((d) => d.amount));

  return (
    <div className="bars">
      {data.map((d) => (
        <div key={d.category} className="bar-row">
          <span>{d.category}</span>

          {/* 👉 show bars ONLY if there are expenses */}
          {expenses.length > 0 && d.amount > 0 && (
            <div className="bar-bg">
              <div
                className="bar-fill"
                style={{ width: `${(d.amount / max) * 100}%` }}
              />
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
