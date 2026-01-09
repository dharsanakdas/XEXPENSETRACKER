import React, { useEffect, useState } from "react";
import Modal from "react-modal";

Modal.setAppElement("#root");

export default function AddExpenseModal({
  isOpen,
  onClose,
  onAdd,
  onEdit,
  expense,
}) {
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("");
  const [date, setDate] = useState("");

  useEffect(() => {
    if (expense) {
      setTitle(expense.title);
      setPrice(expense.price);
      setCategory(expense.category);
      setDate(expense.date);
    } else {
      setTitle("");
      setPrice("");
      setCategory("");
      setDate("");
    }
  }, [expense, isOpen]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title || !price || !category || !date) return;

    const payload = {
      id: expense ? expense.id : Date.now(),
      title,
      price: Number(price),
      category,
      date,
    };

    if (expense) {
      onEdit(payload);
    } else {
      onAdd(payload);
    }

    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onRequestClose={onClose}
      overlayClassName="modal-overlay"
      className="expense-modal"
    >
      <h2>{expense ? "Edit Expense" : "Add Expenses"}</h2>

      <form onSubmit={handleSubmit}>
        <div className="form-grid">
          <input
            name="title"
            type="text"
            placeholder="Title"
            className="form-input"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <input
            name="price"
            type="number"
            placeholder="Price"
            className="form-input"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
          />

          <select
            name="category"
            className="form-input"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="">Select Category</option>
            <option value="Food">Food</option>
            <option value="Entertainment">Entertainment</option>
            <option value="Travel">Travel</option>
          </select>

          <input
            name="date"
            type="date"
            className="form-input"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
        </div>

        <div className="form-actions">
          <button type="submit" className="add-btn">
            {expense ? "Update Expense" : "Add Expense"}
          </button>

          <button type="button" className="cancel-btn" onClick={onClose}>
            Cancel
          </button>
        </div>
      </form>
    </Modal>
  );
}
