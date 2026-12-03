import { useState, useEffect, useCallback } from 'react'; // hooks de React para estado, efectos y memoizacion de funciones
import { usuariosService } from '../services/usuarios.service';


export const useUsuarios = () => { // custom hook: encapsula logica reutilizable
  const [usuarios, setUsuarios] = useState([]); // useState crea estado local ([] es el valor inicial)
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchUsuarios = useCallback(async () => { // useCallback evita recrear la funcion en cada render
    setLoading(true);
    setError(null);
    try {
      const data = await usuariosService.getAll( ); // await espera la Promise de fetch
      setUsuarios(data.users||[]); // actualiza el estado (dispara re-render)
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false); // finally se ejecuta siempre, haya error o no
    }
  }, []); 

  useEffect(() => { // efecto secundario: se ejecuta despues del render
    fetchUsuarios();
  }, [fetchUsuarios]); // se ejecuta cuando fetchusuarios cambia (segun dependencias)
  const agregarusuario=async(datos)=> {
    const creado=await usuariosService.create(datos);
    setUsuarios(prev => [creado, ...prev]);

  };
  return { usuarios, loading, error, refetch: fetchUsuarios,agregarusuario }; // expone datos y funcion para recargar
};

export const useUsuario = (id) => {
  const [usuario, setUsuario] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!id) return; // guard clause: sale temprano si no hay id
    setLoading(true);
    setError(null);
    usuariosService.getById(id) // Promise sin await (usando .then/.catch)
      .then(setUsuario) // .then recibe el resultado exitoso
      .catch(err => setError(err.message)) // .catch atrapa errores
      .finally(() => setLoading(false));
  }, [id]); // se ejecuta cada vez que cambia el id

  return { usuario, loading, error };
};
