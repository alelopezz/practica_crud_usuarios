const Detalle  = ({ usuario, textoGuardado }) => {
  if (!usuario) {
    return (
      <div>
        <h2>Detalle</h2>
        <p>No hay ningún usuario seleccionado</p>
      </div>
    );
  }
  return (
    <div>
      <h2>Detalle</h2>
    
      <p>Id Usuario:{usuario.id}</p>
      <p>Nombre:{usuario.firstName}</p>
      <p>Apellido:{usuario.lastName}</p>
      <p>Edad:{usuario.age}</p>
      <p>Email:{usuario.email}</p>
      {/* <p>
        Comentario: {textoGuardado ? textoGuardado : "Sin nota"}
      </p> */}
    </div>
  );
}
export default Detalle;