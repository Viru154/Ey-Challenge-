import axios from 'axios';

const API_BASE_URL = 'http://localhost:5294/api/products';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const productService = {
  // Obtener todos los productos
  getAll: () => api.get(''),
  
  // Obtener producto por ID
  getById: (id) => api.get(`/${id}`),
  
  // Crear producto
  create: (product) => api.post('', product),
  
  // Actualizar producto
  update: (id, product) => api.put(`/${id}`, product),
  
  // Eliminar producto
  delete: (id) => api.delete(`/${id}`)
};