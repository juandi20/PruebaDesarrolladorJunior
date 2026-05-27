import React, { useState } from 'react';

export default function Tarjeta({ z, mostrarBoton = true, mostrarLinea = false }) {
    
    const [imagenGrande, setImagenGrande] = useState(z.foto[0]);

    return (
        <div className="tarjeta-look">
            <div className="cont-img-look">
                <img 
                    src={`/src/assets/img/${imagenGrande}`}
                    alt={z.nombre} 
                    className="img-look" 
                />
            </div>
            <div className="opciones-miniaturas">
                {z.foto.map((imagenMini, index) => (
                    <img 
                        key={index}
                        src={`/src/assets/img/${imagenMini}`} 
                        alt={`mini-${index}`}
                        
                        className={`img-look-mini ${imagenGrande === imagenMini ? 'active' : ''}`}
                        
                        onClick={() => setImagenGrande(imagenMini)} 
                    />
                ))}
            </div>

            <h3>{z.nombre}</h3>
            {mostrarLinea && <hr className="linea-tarjeta" />}
            <p className="precio-look">${z.precio.toLocaleString('es-CO')}</p>
            {mostrarBoton && <button className="btn-carrito">AGREGAR AL CARRITO</button>}
        </div>
    );
}