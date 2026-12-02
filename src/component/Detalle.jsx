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
       <img src={usuario.image} alt={usuario.firstName} width="150"/> 
      <p>Telefono:{usuario.phone}</p>
      <p>Ciudad:{usuario.address.city}</p>
      


      
    </div>
  );
}
export default Detalle;