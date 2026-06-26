import { useState, useEffect } from "react";
import 'bootstrap/dist/css/bootstrap.min.css';

const URL = import.meta.env.VITE_API_URL;

function MandarFormulario() {
  const [productos, setProductos] = useState([]);
  const [nombre, setNombre] = useState(''); 
  const [precio, setPrecio] = useState('');   
  const [mostrarLista, setMostrarLista] = useState(false); 

  useEffect(() => {
    async function obtenerProductos() {
      try {
        const response = await fetch(URL);
        const datos = await response.json();
        setProductos(datos);
      } catch (error) {
        console.error("Error al buscar productos:", error);
      }
    }
    obtenerProductos();
  }, []);

  const manejarClick = () => {
    if (!nombre || !precio) return; // Evita añadir campos vacíos
    
    const nuevoId = productos.length + 1; 
    const nuevoProducto = { 
      id: nuevoId, 
      nombre: nombre, 
      precio: precio 
    };

    setProductos(item => [...item, nuevoProducto]);
    setNombre('');
    setPrecio('');
    setMostrarLista(true); 
  };

  return (
    <div className="container my-5" style={{ maxWidth: "600px" }}>
      {/* Tarjeta de Formulario */}
      <div className="card shadow-sm p-4 mb-4 bg-white rounded">
        <h2 className="card-title h4 mb-4 text-primary text-center">Introducir Productos</h2>
        
        <div className="mb-3">
          <input 
            className="form-control"
            value={nombre} 
            onChange={(e) => setNombre(e.target.value)} 
            placeholder="introduce producto" 
          />
        </div>

        <div className="mb-4">         
          <input 
            className="form-control"
            type="number"
            value={precio} 
            onChange={(e) => setPrecio(e.target.value)} 
            placeholder="precio" 
          />
        </div>

        <button className="btn btn-primary w-100 fw-bold" onClick={manejarClick}>
          Añadir Producto
        </button>
      </div>

      
      {mostrarLista && productos.length > 0 && (
        <div className="card shadow-sm p-4 bg-white rounded">         
          <ul className="list-group">
            {productos.map(prod => (
              <li className="list-group-item d-flex justify-content-between align-items-center px-0" key={prod.id}>
                <span>{prod.nombre}</span>
                <span>{prod.precio} €</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default MandarFormulario;