import './App.css';
import { useState, useEffect } from 'react';
import Balance from './components/Balance';
import TransactionList from './components/TransactionList';
import AddTransaction from './components/AddTransaction';
import IncomeExpenses from './components/IncomeExpenses';

function App() {

  const dataExample = [
    {id:1, text: "Pago Nómina", amount: 1000},
    {id:2, text: "Cena", amount: -50},
    {id:3, text: "Combustible", amount: -20}
  ]

  // Inicializamos las transacciones usando arrow function
  // Guardamos en savedTransaction 'transactions' del localStorage
  // Si hay se guardan en transaction si no hay se guardan unos ejemplos para probar
  const [transactions, setTransactions] = useState(() => {
    const savedTransactions = localStorage.getItem('transactions');
    
    if (savedTransactions) {
      return JSON.parse(savedTransactions);
    } else {
      return dataExample;
    }
  });

  // Cada vez que haya un cambio en transactions se actualiza/guarda en localStorage
  useEffect(() => {
    // Guardamos el array convertido a texto (JSON.stringify)
    localStorage.setItem("transactions", JSON.stringify(transactions));
  }, [transactions]) // Se ejecuta cada vez que haya un cambio en transactions

  const addTransaction = (text, amount) => {
    let id = Math.floor(Math.random() * 1000);

    const newTransaction = {
      id,
      text,
      amount
    };

    setTransactions([...transactions, newTransaction]);
  }

  // Lo que hace esta funcion es crear una nueva lista de transacciones
  // obviando la que sea igual, por eso en el filter ponemos que la que
  // sea diferente la añadimos pero la que es igual no
  const deleteTransaction = (deleteId) => {
    setTransactions(transactions.filter(t => t.id !== deleteId));
  }


  return (
    <div>
      <Balance transactions={transactions}/>
      <IncomeExpenses transactions={transactions}/>
      <TransactionList transactions={transactions} deleteTransaction={deleteTransaction}/>
      <AddTransaction onAdd={addTransaction}/>
    </div>
  )
}

export default App
