// create summary component which includes 3 sub components Wallet Balance, expence , and a pie chart
import React from 'react';
import PropTypes from 'prop-types';

// import WalletBalance from './WalletBalance';
// import ExpenseSummary from './ExpenseSummary';
// import ExpensePieChart from './ExpensePieChart';    

const Summary = ({ balance, expenses, expenseData }) => {
    return (
        <div className="summary-container" style={{ display: 'flex', justifyContent: 'space-between', width: '100%' ,height: '200px', padding: '10px', boxSizing: 'border-box',backgroundColor: '#f5f5f5', borderRadius: '8px' }}>
            {/* <WalletBalance balance={balance} /> 
            <ExpenseSummary expenses={expenses} />

            <ExpensePieChart data={expenseData} /> */}
            <p>Summary Component Placeholder</p>
        </div> 
    );
}   

Summary.propTypes = {
    balance: PropTypes.number.isRequired,
    expenses: PropTypes.number.isRequired,
    expenseData: PropTypes.arrayOf(PropTypes.object).isRequired,
};
export default Summary;

