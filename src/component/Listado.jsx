const Listado = ({ usuarios, seleccionarUsuario }) => {
  return (
    <div>
      <h1>Listado de usuarios</h1>
      {usuarios.length === 0 ? (
        // Si la lista esta vacia mostramos el mensaje
        <p>No hay usuarios para mostrar</p>

      ) : (
        <table>
            <thead>
              <tr>
                <th>id</th>
                <th>Foto</th>
                <th>Nombre</th>
                <th>Apellido</th>
                <th>Edad</th>
                <th>Email</th>
                <th>Telefono</th>
                <th>Ciudad</th>
                <th>Acciones</th>
                
              </tr>
              
            </thead>
            <tbody>
            {usuarios.map((usuario) => (
              <tr key={usuario.id}> 
                <td>{usuario.id}</td>
                <td> <img src={usuario.image} alt={usuario.firstName} width="50"/> </td>
                <td>{usuario.firstName}</td>
                <td>{usuario.lastName}</td>
                <td>{usuario.age}</td>
                <td>{usuario.email}</td>
                <td>{usuario.phone}</td>
                <td>{usuario.address?.city}</td>

                <td>  <button
                onClick={() => seleccionarUsuario(usuario)}
              >
                 Seleccionar
             </button></td>
              </tr>
            ))}
            </tbody>
        </table>
        // <ul>
        //   
        //     <li key={usuario.id}>
        //       {usuario.title} - 
        //       ${usuario.price}
        //       <button
        //         onClick={() => seleccionarProducto(usuario)}
        //       >
        //         Seleccionar
        //       </button>
        //     </li>
        //   ))}
        // </ul>
      )}

    </div>
  );
}
export default Listado;