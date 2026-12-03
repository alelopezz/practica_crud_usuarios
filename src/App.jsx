import { useReducer, useState,useMemo } from "react";
import { useUsuarios,useUsuario } from "./hooks/useUsuarios";
import Listado from "./component/Listado";
import Detalle from "./component/Detalle";
import Buscador from "./component/Buscador";
import UsuarioForm from "./component/UsuarioForm";


import './App.css'
import { usuariosService } from "./services/usuarios.service";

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
  const {usuarios,loading,error,agregarusuario}=useUsuarios();
  const [errorForm,setErrorform]=useState(null);
 //const [usuarios, setusuarios] = useState([]);
  const [usuarioseleccionado, setusuarioseleccionado] = useState(null);
  const {usuario,loading:loadinDetalle,error:errorDetalle}= useUsuario(usuarioseleccionado)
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

  const handleSubmit= async (formData)=>{
    try {
      const nuevoUsuario =await usuariosService.create(formData);
      agregarusuario(nuevoUsuario)
      console.log("usuario creado:",nuevoUsuario)

      setErrorform(null)
    } catch (error) {
      setErrorform(error.message)
    }

  };
  return (
    <div>

      <h1>Dummy Json</h1>
      {loading && <p>CARGANDO USUARIOS...</p>}

      {error && (
        <p>
          Error: {error}
        </p>
      )}
    <h2> Nuevo Usuario</h2>
      {errorForm && <p>Error:{errorForm}...</p>}
      <UsuarioForm onSubmit={handleSubmit}/> 
      {/* maneja el envio de datos del formulario */}
    <Buscador
    texto={estadoInput.texto}
    cambiarTexto={cambiarTexto}
    limpiarTexto={limpiarTexto}

     />

      <Listado
        usuarios={usuariosFiltrados}
        seleccionarUsuario={(usuario)=>setusuarioseleccionado(usuario.id)}
      />

      {loadinDetalle && <p>CARGANDO detalle...</p>}
       {errorDetalle && (
        <p>
          Error: {errorDetalle}
        </p>
      )}
      {!loadinDetalle && !errorDetalle && (
      <Detalle
        usuario={usuario}
       
      />
      )}
    </div>
  );
}

export default App;