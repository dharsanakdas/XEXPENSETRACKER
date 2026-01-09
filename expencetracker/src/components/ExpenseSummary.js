import { PieChart, Pie, Tooltip, Legend, Cell } from "recharts";

const COLORS = {
  Food: "#8b00ff",
  Entertainment: "#ffa500",
  Travel: "#ffe600",
};

export default function ExpenseSummary({ expenses }) {
  const data = Object.values(
    expenses.reduce((acc, curr) => {
      acc[curr.category] = acc[curr.category] || {
        name: curr.category,
        value: 0,
      };
      acc[curr.category].value += curr.price;
      return acc;
    }, {})
  );

  /* ✅ NO EXPENSE → SHOW ONLY LABELS */
  if (data.length === 0) {
    return (
      <div className="expense-summary">
        <div className="legend-only">
          {Object.keys(COLORS).map((label) => (
            <div key={label} className="legend-item">
              <span
                className="legend-color"
                style={{ backgroundColor: COLORS[label] }}
              />
              <span>{label}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  /* ✅ EXPENSE PRESENT → SHOW PIE CHART */
  return (
    <div className="expense-summary">
      <PieChart width={260} height={260}>
        <Pie
          data={data}
          cx="50%"
          cy="50%"
          outerRadius={90}
          dataKey="value"
          label={({ percent }) => `${Math.round(percent * 100)}%`}
        >
          {data.map((entry) => (
            <Cell
              key={entry.name}
              fill={COLORS[entry.name]}
            />
          ))}
        </Pie>
        <Tooltip />
        <Legend verticalAlign="bottom" />
      </PieChart>
    </div>
  );
}
