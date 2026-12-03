import React, { useState } from 'react';


const UsuarioForm = ({onSubmit}) => { // OnSubmit Entregar, enviar
  
  const [formData, setFormData] = useState({ // estado del formulario
    firstName: '',
    lastName: '',
    email: '',
  });
  const [errors, setErrors] = useState({});



  const validate = () => { // valida que no esten vacios
    const newErrors = {};
    if (!formData.firstName.trim()) newErrors.firstName = 'El nombre es obligatorio';
    if (!formData.lastName.trim()) newErrors.lastName = 'El apellido es obligatorio';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0; // true si no hay errores
  };

  const handleChange = (e) => { // e = evento del DOM
    const { name, value } = e.target; // destructuring de propiedades del input
    setFormData(prev => ({ ...prev, [name]: value })); // spread: copia y actualiza solo el campo modificado
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault(); // evita recarga de pagina por defecto del formulario
    if (!validate()) return;
    onSubmit(formData); // envia datos al componente padre
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="mb-3">
        <label htmlFor="firstName" className="form-label">Nombre *</label>
        <input
          type="text"
          
          id="firstName"
          name="firstName"
          value={formData.firstName} // controlado: React maneja el valor
          onChange={handleChange} // controlado: React maneja el cambio
        />
        {errors.firstName && <div className="invalid-feedback">{errors.firstName}</div>}
      </div>

      <div className="mb-3">
        <label htmlFor="apellido" className="form-label">Apellido *</label>
        <input
          type="text"
          id="lastName"
          name="lastName"
          value={formData.lastName}
          onChange={handleChange}
        />
        {errors.lastName && <div className="invalid-feedback">{errors.lastName}</div>}
      </div>

      <div className="mb-3">
        <label htmlFor="email" className="form-label">Email</label>
        <input
          type="email"
          id="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
        />
      </div>

    <button type="submit" className="btn btn-outline-secondary">Crear Usuario</button>

      {/* <div className="d-flex gap-2">
        <button type="submit" className="btn btn-primary">
          {isEditing ? 'Guardar Cambios' : 'Crear Libro'}
        </button>
        <button type="button" className="btn btn-outline-secondary" onClick={() => navigate('/libros')}>
          Cancelar
        </button>
      </div> */}
    </form>
  );
};

export default UsuarioForm;