import { useState, useEffect } from 'react';

export function Users() {
  // 1. Estado para guardar los datos que nos devuelva la API
  const [usuarios, setUsuarios] = useState([]);
  // Estado para saber si está cargando
  const [cargando, setCargando] = useState(true);

  // 2. El useEffect se ejecuta una sola vez cuando el componente se monta en la pantalla
  useEffect(() => {
    // Aquí ocurre el Ciclo Request -> Response (Módulo 1 y 2)
    fetch('https://jsonplaceholder.typicode.com/users') // Petición HTTP (por defecto es método GET)
      .then((response) => {
        // El servidor nos responde. Verificamos el Código de Estado (ej. 200 OK)
        if (!response.ok) {
          throw new Error('Error en la petición');
        }
        return response.json(); // Convertimos la respuesta string a un Objeto/Array JSON
      })
      .then((data) => {
        setUsuarios(data); // Guardamos el JSON en nuestro estado
        setCargando(false); // Apagamos el indicador de carga
      })
      .catch((error) => {
        console.error('Hubo un problema:', error);
        setCargando(false);
      });
  }, []);

  if (cargando) return <p>Cargando usuarios desde la API...</p>;

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      <h2>Lista de Usuarios (Consumiendo API REST)</h2>
      <ul style={{ listStyleType: 'square' }}>
        {/* 3. Mapeamos el array JSON para pintar cada usuario en el HTML */}
        {usuarios.map((usuario) => (
          <li key={usuario.id} style={{ marginBottom: '10px' }}>
            <strong>{usuario.name}</strong> - ✉️ {usuario.email} <br />
            <small>🏢 Empresa: {usuario.company.name}</small>
          </li>
        ))}
      </ul>
    </div>
  );
}

