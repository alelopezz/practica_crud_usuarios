import { useEffect, useReducer, useState } from "react";
import Listado from "./component/Listado";
import Detalle from "./component/Detalle";
import './App.css'

const estadoInicial = {
  texto: ""
};
const reducer = (estado, accion) => {
  switch (accion.type) {
    case "CAMBIAR_TEXTO":
      return { ...estado,texto: accion.valor};
    case "LIMPIAR":
      return { ...estado,texto: ""};
    default:
      return estado;
  }
}
const App = () => {

  const [usuarios, setusuarios] = useState([]);
  const [usuarioseleccionado, setusuarioseleccionado] = useState(null);
  //const [textoGuardado, setTextoGuardado] = useState("");
  const [error, setError] = useState(null);
  const [estadoInput, dispatch] = useReducer(
    reducer,
    estadoInicial
  );

  const getusuarios = async () => {
    try {
      const peticion = await fetch(
        "https://dummyjson.com/users"
      );
      if (!peticion.ok) {
        throw new Error(`Error HTTP: ${peticion.status}`); // si NO esta ok mostramos el
      }
      const data = await peticion.json();

     
      setusuarios(data.users || []);
      setError(null);

    } catch (err) {

      console.error("Error al obtener usuarios:", err);

      setError(err.message);
      setusuarios([]);
    }
  };

  useEffect(() => {
    getusuarios();
  }, []);

  const cambiarTexto = (event) => {

    const nuevoTexto = event.target.value;

    if (nuevoTexto.length <= 30) {
      dispatch({
        type: "CAMBIAR_TEXTO",
        valor: nuevoTexto
      });
    }
  };

  //const limpiarTexto = () => {

   // dispatch({
   //   type: "LIMPIAR"
  //  });

//};

  //const guardarTexto = () => {

   // setTextoGuardado(estadoInput.texto);

//  };

  return (
    <div>

      <h1>Dummy Json</h1>

      {error && (
        <p>
          Error: {error}
        </p>
      )}

     

      <Listado
        usuarios={usuarios}
        seleccionarUsuario={setusuarioseleccionado}
      />

      <Detalle
        usuario={usuarioseleccionado}
        textoGuardado={textoGuardado}
      />

    </div>
  );
}

export default App;