function TransactionList({transactions, deleteTransaction}) {

    return (
        <div>
            <h2>Transaction List</h2>
            <ul>
                {transactions.map((transaction) => (
                // En TransactionList.jsx
                // Cambia tu <li> actual por esto:
                <li key={transaction.id} className={transaction.amount < 0 ? 'minus' : 'plus'}>
                    {transaction.text} 
                    <span>{transaction.amount < 0 ? '-' : '+'}{Math.abs(transaction.amount)}€</span>
                    <button onClick={() => deleteTransaction(transaction.id)} className="delete-btn">x</button>
                </li>
                ))}
            </ul>
        </div>
    )
}

export default TransactionList;