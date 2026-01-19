# 💰 Gestor de Gastos (Expense Tracker)

Una aplicación web sencilla y moderna para llevar el control de tus ingresos y gastos personales. Desarrollada con **React** y **Vite**, enfocada en la gestión de estado y persistencia de datos.

![Vista Previa App](public/imgs/Main.jpg)


## 🚀 Características

* **Balance en tiempo real:** Cálculo automático del total disponible.
* **Desglose:** Visualización separada de Ingresos (verde) y Gastos (rojo).
* **Historial:** Lista de transacciones con indicador visual de tipo.
* **Gestión:** Añadir y eliminar transacciones fácilmente.
* **Persistencia:** Los datos se guardan en el `localStorage` del navegador, por lo que no se pierden al recargar.
* **Diseño Adaptable:** Soporte para **Modo Oscuro / Claro** según la configuración de tu sistema.

## 🛠️ Tecnologías Utilizadas

* **React (Vite):** Librería principal para la interfaz.
* **JavaScript (ES6+):** Lógica de arrays (`map`, `filter`, `reduce`).
* **CSS3:** Estilos personalizados con variables CSS y diseño responsive.
* **LocalStorage API:** Para almacenamiento de datos en el cliente.

## 📚 Conceptos de React Aplicados

Este proyecto fue creado con fines educativos para practicar:
* **Hooks:** `useState` para el estado y `useEffect` para los efectos secundarios (persistencia).
* **Componentes:** Arquitectura modular (`Balance`, `TransactionList`, etc.).
* **Props & State:** Flujo de datos unidireccional y comunicación Hijo ➡️ Padre.
* **Listas y Keys:** Renderizado dinámico de arrays.
* **Formularios:** Manejo de inputs controlados.

## 📂 Estructura del Proyecto

```text
src/
 ├── components/
 │    ├── AddTransaction.jsx   # Formulario de entrada
 │    ├── Balance.jsx          # Muestra el total
 │    ├── IncomeExpenses.jsx   # Cajas de Ingresos/Gastos
 │    └── TransactionList.jsx  # Historial y botón de borrar
 ├── App.jsx                   # Lógica principal y Estado
 ├── index.css                 # Estilos globales
 └── main.jsx                  # Punto de entrada
``` 
 
## 🔧 Instalación y Uso

Si quieres correr este proyecto en tu máquina local:

1. **Clonar el repositorio:**
   ```bash
   git clone https://github.com/camiliillo18/gestor-gastos.git
   ```

2. **Instalar dependencias:**
   ```bash
   cd gestor-gastos
   npm install
   ```
3. **Iniciar el servidor de desarrollo:**
    ```bash
   npm run dev
   ```