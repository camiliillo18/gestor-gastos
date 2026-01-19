function IncomeExpenses({transactions}) {
    
     // Guarda en amount SOLO las cantidades recibidas
    const amounts = transactions.map(transaction => transaction.amount);
    
    
    // Filtramos solo los mayores a 0 y con el reduce sumamos
    const incomes = amounts
        .filter(item => item > 0)
        .reduce((acc, item) => (acc += item), 0)
        .toFixed(2);

    // Filtramos los menores a 0 y con el reduce sumamos
    const expenses = amounts
        .filter(item => item < 0)
        .reduce((acc, item) => (acc += item), 0)
        .toFixed(2);

    
    return (
        <div>
            <h2>Income Expenses</h2>
            <p>Total de Ingresos: <span style={{color:"green"}}>{incomes} €</span></p>
            <p>Total de Gastos: <span style={{color:"red"}}>{expenses} €</span></p>
        </div>
    )
}

export default IncomeExpenses;