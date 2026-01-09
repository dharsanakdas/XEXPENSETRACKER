import React, { useState } from "react";
import Modal from "react-modal";

Modal.setAppElement("#root");

export default function AddIncomeModal({ isOpen, onClose, onAdd }) {
  const [amount, setAmount] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!amount) return;

    onAdd(Number(amount));
    setAmount("");
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onRequestClose={onClose}
      overlayClassName="modal-overlay"
      className="income-modal"
    >
      <h2>Add Balance</h2>

      <form onSubmit={handleSubmit} className="income-form">
        <input
          type="number"
          placeholder="Income Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          className="form-input"
        />

        <button type="submit" className="add-btn">
          Add Balance
        </button>

        <button type="button" className="cancel-btn" onClick={onClose}>
          Cancel
        </button>
      </form>
    </Modal>
  );
}
