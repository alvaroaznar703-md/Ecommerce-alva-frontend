import { useFetch } from "../hooks/useFetch";
import { useParams, useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import { useCarritoStore } from "../store/carritoStore";
import styles from "./DetalleProducto.module.css";

export const DetalleProducto = () => {
const agregarProductos = useCarritoStore(
    (state) => state.agregarProductos
  );
const { id } = useParams();
 const navigate = useNavigate();

 const API_URL = import.meta.env.VITE_API_BASE_URL;

const {data, cargando, error}= useFetch( `${API_URL}/api/productos/${id}`)
const producto = data?.producto;

 if (cargando){
        return(
             <div>
        <h3>Cargando producto</h3>
        <p>Cargando...</p>
             </div>

        );
    }
   if (error){
        return(
             <div>
        <h3>Error al cargar producto</h3>
        <p>No se pudo obtener el producto.</p>
        <Link to="/productos">Volver</Link>
             </div>

        );
  
}
if (!producto) {
        return (
            <div>
                <h3>Producto no encontrado</h3>
                <Link to="/productos">Volver</Link>
            </div>
        );
    }
return (
    <div className={styles.contenedor}>

        <img
            className={styles.imagenDetalle}
            src={`${API_URL}${producto.imagen}`}
            alt={producto.nombre}
        />

        <div>
            <h1 className={styles.titulo}>
                {producto.nombre}
            </h1>

            <p className={styles.parrafo}>
                {producto.descripcion}
            </p>

            <h2 className={styles.titulo}>
                ${producto.precio}
            </h2>

            <p className={styles.parrafo}>Stock disponible: {producto.stock}</p>

            <Link className={styles.link} to="/productos">
                ← Volver a productos
            </Link>

            <button
    className={styles.boton}
    onClick={() => {
        agregarProductos(producto);
        navigate("/compra");
    }}
>
    Comprar
</button>
        </div>

    </div>
);
}
