import { useState } from "react";

function AddTransaction({onAdd}) {

    const [text, setText] = useState("");
    const [amount, setAmount] = useState("");
    
    const onSubmit = (e) => {
        e.preventDefault();

        const amountNumber = parseFloat(amount);

        // 1. Validar que haya texto (trim quita espacios en blanco al inicio/final)
    if (text.trim() === "") {
        alert("Por favor, añade un concepto");
    } else if (amount === "" || amountNumber === 0 || isNaN(amountNumber)) {
        alert("Por favor, introduce una cantidad válida distinta de 0");
    } else {
        onAdd(text, amountNumber);
        setText("");
        setAmount("");
    }}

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
                <input type="number" name="amount" id="amount" value={amount} onChange={(e) => setAmount(e.target.value)}/>
                <br />

                <p id="formError"></p>

                <button type="submit">Enviar</button>
            </form>
        </div>
    )
}

export default AddTransaction;