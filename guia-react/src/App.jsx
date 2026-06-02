import React, { useState, useEffect } from 'react';
import ReactDOM from 'react-dom';
import { createRoot } from 'react-dom/client';
import './App.css';
import Saludo from './saludo';


function Contador() {
  const [cuenta, setCuenta] = useState(0);

  return (
    <div>
      <p>Cuenta: {cuenta}</p>
      <button onClick={() => setCuenta(cuenta + 1)}>Incrementar</button>
    </div>
  );
}


function Boton() {
  const [mensaje, setMensaje] = useState('Haz clic en el boton');

  function manejarClick() {
    setMensaje("¡Botón clickeado!");
  }

  return (
    <div>
      <p>{mensaje}</p>
      <button onClick={manejarClick}>Click aquí</button>
    </div>
  );
}


function ContadorConEfecto() {
  const [cuenta, setCuenta] = useState(0);

  useEffect(() => {
    document.title = `Cuenta: ${cuenta}`
  }, cuenta);

  return (
    <div>
      <p>Cuenta: {cuenta}</p>
      <button onClick={() => setCuenta(cuenta + 1)}>Incrementar</button>
    </div>
  );
}


function App() {
  // En React 18 render() fue reemplazado por createRoot()
  // https://18.react.dev/reference/react-dom/render
  // https://18.react.dev/reference/react-dom/client/createRoot
  //
  // ReactDOM.render(<Saludo nombre="Mundo" />, document.getElementById('root'));
  //
  // const root = createRoot(document.getElementById('root'));
  // root.render(<Saludo nombre="Mundo" />);

  return (
    <div>
      <Saludo nombre="Mundo" />
      <Contador />
      <Boton />
      <ContadorConEfecto />
    </div>
  );
}

export default App
