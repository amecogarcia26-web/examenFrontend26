import { useState, useEffect } from "react";
import 'bootstrap/dist/css/bootstrap.min.css'
const URL = import.meta.env.VITE_API_URL;

function ListaProductos() {

  const [productos, setProductos] = useState([]);

  const [nombre, SetNombre] = useState('');

  const [precio, SetPrecio] = useState('');

  useEffect(() => {
    async function obtenerProductos() {
      const response = await fetch(URL);
      const datos = await response.json();
      setProductos(datos);
    };
    obtenerProductos();
  }, []);
   
  return (
    <>
      <h2>Lista de productos</h2>

      <ul>
        {productos.map((e) => (
          <li style={{listStyle:"none"}} key={e.id}>
            {e.nombre} --- {e.precio}
          </li>
        ))}
      </ul>

    </>
  );
}
export default ListaProductos;
