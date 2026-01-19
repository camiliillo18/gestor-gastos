import { useState } from "react";

function AddTransaction({onAdd}) {

    const [text, setText] = useState("");
    const [amount, setAmount] = useState(0);

    const onSubmit = (e) => {
        e.preventDefault();

        onAdd(text, amount);
        setText("");
        setAmount(0);
    }

    return (    
        <div>
            <h2>Add Transaction</h2>
            {/* Se pone el onSubmit aqui porque como el button es type="submit"
            lo reconoce directamente le des al boton o al enter directamente */}
            <form onSubmit={onSubmit}>
                <label htmlFor="text">Concepto: </label>
                <input type="text" name="text" id="text" value={text} onChange={(e) => setText(e.target.value)}/>
                <br />
                <label htmlFor="amount">Cantidad: </label>
                <input type="number" name="amount" id="amount" value={amount} onChange={(e) => setAmount(parseFloat(e.target.value))}/>
                <br />

                <button type="submit">Enviar</button>
            </form>
        </div>
    )
}

export default AddTransaction;