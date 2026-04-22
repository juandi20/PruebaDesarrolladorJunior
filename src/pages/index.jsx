import React, { useState } from 'react';
import zapatos from "../data/zapato.json";
import Tarjeta from './tarjeta';

export default function Producto() {
    const [zapatoSeleccionado, setZapatoSeleccionado] = useState(zapatos[0]);
    const [fotoPrincipal, setFotoPrincipal] = useState(zapatoSeleccionado.foto[0]);
    return (

    <div>
        <header>
            <h1 className='hot-sale'>HOT SALE -30% EN SANDALIAS</h1>
            <div className='cont-nav1'>
                <nav>
                    <ul>
                        <li><a href="#">DIRECTORIO DE TIENDAS</a></li>
                        <li><a href="#">SERVICIO AL CLIENTE</a></li>
                        <li><a href="#">MI CUENTA</a></li>
                    </ul>
                </nav>
            </div>
            <section className='cont-nav2'>
                <div className='cont-logo'>
                    <div className='cont-izq'>
                        <img src="src/assets/img/12.jpg" alt="" />
                        <h1>Hush Puppies</h1>
                    </div>
                    <div className='cont-der'>
                        <form action="">
                            <input type="search" placeholder="BUSCAR"/>
                            <button type="submit" >&#10140; </button>
                        </form>
                        <h3>ENVIOS GRATIS PARA PEDIDOS SUPERIORES A $300.000</h3>
                    </div>
                    
                </div>
            
            
                <nav className='nav-principal'>
                    <div>
                        <ul className='nav-links'>
                            <li><a href="#">HOMBRE</a></li>
                            <li><a href="#">MUJER</a></li>
                            <li><a href="#">BLOG</a></li>
                            <li><a href="#">HISTORIA</a></li>
                            <li><a href="#">TIENDAS</a></li>
                        </ul>
                    </div>
                    <div className='cont-carrito'>
                        <span className='icono-bolsa'>👜</span>
                        <span className='nav-carrito'>CARRITO 0</span>
                    </div>
                </nav>
            </section> 
        </header>
        <hr />
        <section className='imagen-info'>
            <div className='cont-imagen'>
                <nav className="breadcrumb">
                    <a href="/">HUSHPUPPIESCO</a> 
                    <span> / </span>
                    <a href="/calzado">CALZADO</a> 
                    <span> / </span>
                    <a href=''>ZAPATILLA HOMBRE PELIKAN</a>
                </nav>

                <div className='contenedor-imagenes'>
                    <img className='img-principal'
                    src={`/src/assets/img/${fotoPrincipal}`} 
                    alt={zapatoSeleccionado.nombre} 
                    />
                    <hr />
                    <div className="mini-galeria">
                        {zapatoSeleccionado.foto.map((foto, index) => (
                            <img 
                                key={index}
                                src={`/src/assets/img/${foto}`} 
                                alt={`Vista ${index + 1}`}
                                onClick={() => setFotoPrincipal(foto)} 
                                className={fotoPrincipal === foto ? 'active' : ''}
                            />
                        ))}
                    </div>
                </div>
                
            </div>
            <div className='cont-info'>
                <h1 className='info-nombre'>{zapatoSeleccionado.nombre}</h1>
                <p className='info-precio'>
                    ${zapatoSeleccionado.precio.toLocaleString('es-CO')}
                </p>
                <p className='info-codigo'>Cod. de producto {zapatoSeleccionado.referencia}</p>

                <div className='cont-color-talla'>
                    <div className="seccion-color">
                        <p className="etiqueta">COLOR</p>
                        <img src={`/src/assets/img/${fotoPrincipal}`} alt="Color" className="mini-color" />
                    </div>

                    <div className="seccion-tallas">
                        <p className="etiqueta">TALLA</p>
                        <div className="grid-tallas">
                            {['5', '5.5', '6', '6.5', '7', '7.5', '8', '8.5', '9', '9.5'].map(talla => (
                                <button key={talla} className="btn-talla">{talla}</button>
                            ))}
                        </div>
                        <a href="#" className="guia-tallas">GUÍA DE TALLAS</a>
                    </div>        
                </div>

                <button className="btn-carrito">AÑADIR AL CARRITO</button>
            </div>
        </section>

        <section className='cont-informativo'>
            <h1>DETALLES DE PRODUCTO</h1>
            <hr />
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. 
                Nobis nisi quaerat hic corrupti praesentium. Possimus quia nihil, 
                asperiores unde dicta, odit consequuntur quae quibusdam necessitatibus 
                accusantium iste neque porro dolorum Lorem ipsum dolor sit amet consectetur adipisicing elit. 
                Qui porro ducimus perferendis doloremque perspiciatis minus, animi tempore sapiente a ut hic dolore 
                sed nostrum fugiat quod saepe. Non, quo omnis, Lorem ipsum dolor sit amet consectetur adipisicing elit. 
                Porro, cumque neque nisi, culpa distinctio quod explicabo voluptatum nobis maiores praesentium consequatur labore, 
                fuga voluptatem accusantium quis quo sed!</p>
            <h1>TECNOLOGIAS</h1>
            <hr />
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Minus reprehenderit labore numquam quidem, 
                doloribus quo consequuntur magnam quaerat est mollitia nobis quia quisquam reiciendis quasi quibusdam maiores animi pariatur fuga.</p>    
        </section>

        <section className="completa-tu-look">
                <h2 className="titulo-seccion">COMPLETA TU LOOK</h2>
                <div className="grid-productos">
                    
                    {zapatos
                        .filter((z) => {
                            const idNumerico = parseInt(z.id);
                            return idNumerico >= 2 && idNumerico <= 5;
                        })
                        .map((z) => (
                            
                            <Tarjeta key={z.id} z={z} />
                        ))
                    }
                </div>
            </section>

        <section className="productos-recomendados">
            <h2 className="titulo-seccion2">PRODUCTOS RECOMENDADOS</h2>
            <hr />
            <div className="grid-productos">
                {zapatos
                    .filter((z) => {
                        const idsPermitidos = [4, 6, 7, 8];
                        return idsPermitidos.includes(parseInt(z.id));
                    })
                    .map((z) => (
                        <Tarjeta key={z.id} z={z} 
                            mostrarBoton={false}
                            mostrarLinea={true}
                         />
                        
                    ))
                }
            </div>
        </section>

        <section className='redes-sociales'>
            <div>
                <h1>@HUSHPUPPIESCO</h1>
            </div>
            <hr />
            <div className='logo-redes'>
                <img src="/src/assets/img/facebook.png" alt="" />
                <img src="/src/assets/img/instagram.png" alt="" />
            </div>
        </section>
        <section className='cont-nav-final'>
            <div>
                <h3>SERVICIO AL CLIENTE</h3>
                <nav>
                    <ul>
                        <li><a href="#">CONTACTENOS</a></li>
                        <li><a href="#">CAMBIOS Y DEVOLUCIONES</a></li>
                        <li><a href="#">POLITICAS DE LA TIENDA</a></li>
                        <li><a href="#">POLITICAS DE DATOS</a></li>
                    </ul>
                </nav>
            </div>
            <div>
                <h3>MI CUENTA</h3>
                <nav>
                    <ul>
                        <li><a href="#">MIS PEDIDOS</a></li>
                        <li><a href="#">MIS DEVOLUCIONES</a></li>
                    </ul>
                </nav>
            </div>
            <div>
                <h3>RECURSOS</h3>
                <nav>
                    <ul>
                        <li><a href="#">TIENDAS</a></li>
                        <li><a href="#">DEVOLUCIONES</a></li>
                    </ul>
                </nav>
            </div>
            <div>
                <h3>NEWSLETTER</h3>
                <p>Registrate para ser el primero en recibir nuestras noticias</p>
                <form action="">
                    <input type="search" placeholder="E-MAIL"/>
                    <button type="submit" >&#10140; </button>
                </form>
            </div>
        </section>
        <hr />
        <footer>

        </footer>

    </div>
  );
}