function Balance({transactions}) {

    // Guarda en amount SOLO las cantidades recibidas
    const amounts = transactions.map(transaction => transaction.amount);
    // Itera en todas las cantidades y suma el acumulador a cada una de ellas
    // el ,0 lo que hace es inicializar el acumulador (acc) a 0
    const total = amounts.reduce((acc, item) => (acc += item), 0).toFixed(2);

    return (
        <div>
            <h2>Balance</h2>
            <p>El balance total es: {total}€</p>
        </div>
    )
}

export default Balance;