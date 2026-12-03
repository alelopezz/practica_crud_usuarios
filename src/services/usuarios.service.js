const API_URL="https://dummyjson.com/users"
const handleResponse = async (response) => { // funcion auxiliar para procesar respuestas fetch
  if (!response.ok) { // response.ok es true si el status HTTP esta entre 200-299
    const error = await response.json().catch(() => ({ error: 'Error de conexion' })); // response.json() convierte el body a objeto JS
    throw new Error(error.error || `Error HTTP: ${response.status}`);
  }
  return response.json();
};

export const usuariosService = {
  async getAll() { // funcion async devuelve una Promise

    const response = await fetch(API_URL); // fetch es la API nativa del navegador para peticiones HTTP
    return handleResponse(response);
  },

  async getById(id) {
    const response = await fetch(`${API_URL}/${id}`); // interpolacion de string con backticks
    return handleResponse(response);
  },

  async create(usuario) {
    const response = await fetch(`${API_URL}/add`, {
      method: 'POST', // metodo HTTP para crear recursos
      headers: { 'Content-Type': 'application/json' }, // indica que enviamos JSON
      body: JSON.stringify(usuario), // convierte el objeto JS a string JSON
    });
    return handleResponse(response);
  },

//   async update(id, usuario) {
//     const response = await fetch(`${API_URL}/${id}`, {
//       method: 'PUT', // metodo HTTP para actualizar recursos completos
//       headers: { 'Content-Type': 'application/json' },
//       body: JSON.stringify(libro),
//     });
//     return handleResponse(response);
//   },

//   async remove(id) {
//     const response = await fetch(`${API_URL}/${id}`, {
//       method: 'DELETE', // metodo HTTP para eliminar recursos
//     });
//     return handleResponse(response);
//   },

//   async restore(id) {
//     const response = await fetch(`${API_URL}/${id}/restore`, {
//       method: 'PATCH', // metodo HTTP para actualizaciones parciales
//     });
//     return handleResponse(response);
//   }
};