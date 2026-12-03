import { useReducer, useState,useMemo } from "react";
import { useUsuarios } from "./hooks/useUsuarios";
import Listado from "./component/Listado";
import Detalle from "./component/Detalle";
import Buscador from "./component/Buscador";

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
  const {usuarios,loading,error}=useUsuarios();
 //const [usuarios, setusuarios] = useState([]);
  const [usuarioseleccionado, setusuarioseleccionado] = useState(null);
  //const [textoGuardado, setTextoGuardado] = useState("");
  //const [error, setError] = useState(null);
  const [estadoInput, dispatch] = useReducer(
    reducer,
    estadoInicial
  );

  // const getusuarios = async () => {
  //   try {
  //     const peticion = await fetch(
  //       "https://dummyjson.com/users"
  //     );
  //     if (!peticion.ok) {
  //       throw new Error(`Error HTTP: ${peticion.status}`); // si NO esta ok mostramos el
  //     }
  //     const data = await peticion.json();

     
  //     setusuarios(data.users || []);
  //     setError(null);

  //   } catch (err) {

  //     console.error("Error al obtener usuarios:", err);

  //     setError(err.message);
  //     setusuarios([]);
  //   }
  // };

  // useEffect(() => {
  //   getusuarios();
  // }, []);

  const cambiarTexto = (event) => {

    const nuevoTexto = event.target.value;

    if (nuevoTexto.length <= 30) {
      dispatch({
        type: "CAMBIAR_TEXTO",
        valor: nuevoTexto
      });
    }
  };

  const limpiarTexto = () => {

    dispatch({
      type: "LIMPIAR"
    });

};

  //const guardarTexto = () => {

   // setTextoGuardado(estadoInput.texto);

//  };
const usuariosFiltrados = useMemo(() => {
  return usuarios.filter(usuario =>
    usuario.firstName.toLowerCase().includes(
         estadoInput.texto.toLowerCase()
    )
  );
}, [usuarios, estadoInput.texto]);


  return (
    <div>

      <h1>Dummy Json</h1>
      {loading && <p>CARGANDO USUARIOS...</p>}

      {error && (
        <p>
          Error: {error}
        </p>
      )}

    <Buscador
    texto={estadoInput.texto}
    cambiarTexto={cambiarTexto}
    limpiarTexto={limpiarTexto}

     />

      <Listado
        usuarios={usuariosFiltrados}
        seleccionarUsuario={setusuarioseleccionado}
      />

      <Detalle
        usuario={usuarioseleccionado}
        // textoGuardado={textoGuardado}
      />

    </div>
  );
}

export default App;