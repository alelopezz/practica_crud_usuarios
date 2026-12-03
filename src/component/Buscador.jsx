import React from 'react'

const Buscador = ({texto,cambiarTexto,limpiarTexto}) => {
  return (
    <div>
      <h2>Buscar usuario</h2>
      <input type="text" value={texto} onChange={cambiarTexto} placeholder='Buscar por nombre'/>
      <button onClick={limpiarTexto}>Limpiar</button>

    </div>
  )
}

export default Buscador
