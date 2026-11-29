import { useEffect, useState } from 'react';
import './App.css';

function App() {
  const [productos, setProductos] = useState([]);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [usuario, setUsuario] = useState(null);
  const [modo, setModo] = useState('login');
  const [error, setError] = useState('');
  const [mensaje, setMensaje] = useState('');
  const [cargando, setCargando] = useState(true);
  const [nombre, setNombre] = useState('');
  const [descripcion, setDescripcion] = useState('');
  const [precio, setPrecio] = useState('');
  const [cantidad, setCantidad] = useState('');
  const [productoEditando, setProductoEditando] = useState(null);

  // filtro para buscar productos del inventario
  const [filtroProductos, setFiltroProductos] = useState('');

    // búsqueda de productos en la API externa
  const [busquedaExterna, setBusquedaExterna] = useState('');
  const [productosExternos, setProductosExternos] = useState([]);
  const [busquedaRealizada, setBusquedaRealizada] = useState(false);
  const [buscandoExterno, setBuscandoExterno] = useState(false);

  // consultamos los productos
  const obtenerProductos = async () => {
    try {
      const respuesta = await fetch(
        'https://proyecto-final-ecfz.onrender.com/api/productos'
      );
      
      if (!respuesta.ok) {
        throw new Error('Error al consultar productos');
      }

      const datos = await respuesta.json();
      setProductos(datos);

      } catch (error) {
      setError('No se pudieron cargar los productos.');
    } finally {
      setCargando(false);
    }
  };

  // cargamos los productos al iniciar
  useEffect(() => {
    obtenerProductos();
  }, []);

  // recuperamos la sesión guardada
  useEffect(() => {
    const token = localStorage.getItem('token');
    const usuarioGuardado = localStorage.getItem('usuario');
      
    if (token && usuarioGuardado) {
      try {
        setUsuario(JSON.parse(usuarioGuardado));
        } catch (error) {
          localStorage.removeItem('token');
          localStorage.removeItem('usuario');
        }
      }
    }, []);

  // el inicio de sesión
  const iniciarSesion = async (e) => {
    e.preventDefault();
    setError('');
    setMensaje('');

    try {
      const respuesta = await fetch(
        'https://proyecto-final-ecfz.onrender.com/api/login',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({ username, password })
        }
      );

      const datos = await respuesta.json();

      if (!respuesta.ok) {
        throw new Error(datos.error || 'No se pudo iniciar sesión');
      }

      localStorage.setItem('token', datos.token);
      localStorage.setItem('usuario', JSON.stringify(datos.usuario));

      setUsuario(datos.usuario);
      setPassword('');

    } catch (error) {
      setError(error.message);
    }
  };

  // el registro de usuario
  const registrarUsuario = async (e) => {
    e.preventDefault();
    setError('');
    setMensaje('');

    try {
      const respuesta = await fetch(
        'https://proyecto-final-ecfz.onrender.com/api/register',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({ username, password })
        }
      );

      const datos = await respuesta.json();

      if (!respuesta.ok) {
        throw new Error(datos.error || 'No se pudo registrar el usuario');
      }

      setMensaje('Cuenta creada correctamente. Ya puedes iniciar sesión.');
      setModo('login');
      setPassword('');

    } catch (error) {
      setError(error.message);
    }
  };

  // la creación de producto
  const crearProducto = async (e) => {
    e.preventDefault();
    setError('');
    setMensaje('');

    try {
      const token = localStorage.getItem('token');

      const respuesta = await fetch(
        'https://proyecto-final-ecfz.onrender.com/api/productos',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          },
          body: JSON.stringify({
            nombre,
            descripcion,
            precio: Number(precio),
            cantidad: Number(cantidad)
          })
        }
      );

      const datos = await respuesta.json();

      if (!respuesta.ok) {
        throw new Error(datos.error || 'No se pudo registrar el producto');
      }

      await obtenerProductos();

      setNombre('');
      setDescripcion('');
      setPrecio('');
      setCantidad('');

      setMensaje('Producto registrado correctamente.');

    } catch (error) {
      setError(error.message);
    }
  };

  // preparación de los datos para editar
  const prepararEdicion = (producto) => {
    setProductoEditando(producto._id);
    setNombre(producto.nombre);
    setDescripcion(producto.descripcion || '');
    setPrecio(String(producto.precio));
    setCantidad(String(producto.cantidad));
    setError('');
    setMensaje('');
  };

  // las actualizaciones de algún producto
  const actualizarProducto = async (e) => {
    e.preventDefault();
    setError('');
    setMensaje('');

    try {
      const token = localStorage.getItem('token');

      const respuesta = await fetch(
        `https://proyecto-final-ecfz.onrender.com/api/productos/${productoEditando}`,
        {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          },
          body: JSON.stringify({
            nombre,
            descripcion,
            precio: Number(precio),
            cantidad: Number(cantidad)
          })
        }
      );

      const datos = await respuesta.json();

      if (!respuesta.ok) {
        throw new Error(datos.error || 'No se pudo actualizar el producto');
      }

      await obtenerProductos();

      setProductoEditando(null);
      setNombre('');
      setDescripcion('');
      setPrecio('');
      setCantidad('');

      setMensaje('Producto actualizado correctamente.');

    } catch (error) {
      setError(error.message);
    }
  };

  // cancelamos la edición
  const cancelarEdicion = () => {
    setProductoEditando(null);
    setNombre('');
    setDescripcion('');
    setPrecio('');
    setCantidad('');
    setError('');
  };

  // eliminamos el producto
  const eliminarProducto = async (id) => {
    const confirmar = window.confirm(
      '¿Estás seguro de que deseas eliminar este producto?'
    );

    if (!confirmar) {
      return;
    }

    setError('');
    setMensaje('');

    try {
      const token = localStorage.getItem('token');

      const respuesta = await fetch(
        `https://proyecto-final-ecfz.onrender.com/api/productos/${id}`,
        {
          method: 'DELETE',
          headers: {
            'Authorization': `Bearer ${token}`
          }
        }
      );

      const datos = await respuesta.json();

      if (!respuesta.ok) {
        throw new Error(datos.error || 'No se pudo eliminar el producto');
      }

      await obtenerProductos();
      setMensaje('Producto eliminado correctamente.');

    } catch (error) {
      setError(error.message);
    }
  };


  // buscamos productos en la API externa
  const buscarProductosExternos = async (e) => {
    e.preventDefault();
    setError('');
    setProductosExternos([]);
    setBuscandoExterno(true);
    setBusquedaRealizada(true);

    try {
      const respuesta = await fetch(
        `https://proyecto-final-ecfz.onrender.com/api/externa/buscar?q=${encodeURIComponent(busquedaExterna)}`
      );

      const datos = await respuesta.json();

      if (!respuesta.ok) {
        throw new Error(datos.error || 'No se pudieron buscar productos');
      }

      setProductosExternos(datos.products || []);

    } catch (error) {
      setError(error.message);
    } finally {
      setBuscandoExterno(false);
    }
  };

  // filtramos los productos del inventario
  const productosFiltrados = productos.filter((producto) => {
    const busqueda = filtroProductos.toLowerCase();

    return (
      producto.nombre.toLowerCase().includes(busqueda) ||
      (producto.descripcion || '').toLowerCase().includes(busqueda)
    );
  });

  // cerrar sesión
  const cerrarSesion = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('usuario');

    setUsuario(null);
    setUsername('');
    setPassword('');
    setError('');
    setMensaje('');
    setProductoEditando(null);
  };

  return (
    <div className="app">

      <header className="header">
        <div>
          <h1>Mi Inventario</h1>
          <p>Sistema de administración de productos</p>
        </div>
      </header>

      <main className="main">

        {!usuario ? (

          <section className="content login">

            <h2>
              {modo === 'login' ? 'Iniciar sesión' : 'Crear cuenta'}
            </h2>

            <p>
              {modo === 'login'
                ? 'Ingresa tus datos para acceder al sistema.'
                : 'Registra tus datos para crear una cuenta.'}
            </p>

            <form onSubmit={modo === 'login' ? iniciarSesion : registrarUsuario}>

              <label>Usuario</label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />

              <label>Contraseña</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />

              <button type="submit">
                {modo === 'login' ? 'Ingresar' : 'Registrarme'}
              </button>

            </form>

            {error && <p className="error">{error}</p>}
            {mensaje && <p className="success">{mensaje}</p>}

            <button
              className="link-button"
              onClick={() => {
                setModo(modo === 'login' ? 'registro' : 'login');
                setError('');
                setMensaje('');
              }}
            >
              {modo === 'login'
                ? '¿No tienes cuenta? Regístrate'
                : '¿Ya tienes cuenta? Inicia sesión'}
            </button>

          </section>

        ) : (

          <>

            <section className="welcome">
              <h2>¡Bienvenido, {usuario.username}!</h2>
              <p>Rol: {usuario.rol}</p>
              <button onClick={cerrarSesion}>Cerrar sesión</button>
            </section>

            <section className="content">

              <h2>Productos registrados</h2>
              
              <div className="buscador-inventario">
                <input
                  type="text"
                  placeholder="Buscar por nombre o descripción..."
                  value={filtroProductos}
                  onChange={(e) => setFiltroProductos(e.target.value)}
                />
              </div>

              <div className="buscador-externo">
                <h3>Buscar productos externos</h3>
                <p>Consulta productos disponibles en un catálogo externo.</p>
                <form onSubmit={buscarProductosExternos}>
                  
                  <input
                  type="text"
                  placeholder="Ej. phone, laptop, perfume..."
                  value={busquedaExterna}
                  onChange={(e) => setBusquedaExterna(e.target.value)}
                  required
                  />
                  
                  <button type="submit" disabled={buscandoExterno}>
                    {buscandoExterno ? 'Buscando...' : 'Buscar productos'}
                    </button>
                    </form>
                    
                    {buscandoExterno && <p>Consultando catálogo externo...</p>}
                    {busquedaRealizada && !buscandoExterno && productosExternos.length === 0 && (
                      <p>No se encontraron productos.</p>
                      )}
                      
              <div className="productos">
                {productos.length > 0 && productosFiltrados.length === 0 && (
                  <p className="empty-message">
                    No se encontraron productos que coincidan con la búsqueda.
                  </p>
                )}

                {productosExternos.map((producto) => (
                <article className="producto" key={producto.id}>
                  
                  <h3>{producto.title}</h3>
                  
                  <img
                  src={producto.thumbnail}
                  alt={producto.title}
                  style={{ width: '120px', height: '120px', objectFit: 'contain' }}
                  />
                  
                  <p>{producto.description}</p>
                  
                  <p>
                    <strong>Precio:</strong> ${producto.price}
                  </p>

                  <p>
                   <strong>Categoría:</strong> {producto.category}
                  </p>

                  <p>
                   <strong>Existencias externas:</strong> {producto.stock}
                  </p>
                  
                  </article>
                ))}
                
              </div>
              
            </div>

              {usuario.rol === 'admin' && (
                <form
                  className="form-producto"
                  onSubmit={productoEditando ? actualizarProducto : crearProducto}
                >

                  <h3>
                    {productoEditando ? 'Editar producto' : 'Agregar nuevo producto'}
                  </h3>

                  <label>Nombre del producto</label>
                  <input
                    type="text"
                    value={nombre}
                    onChange={(e) => setNombre(e.target.value)}
                    required
                  />

                  <label>Descripción</label>
                  <textarea
                    value={descripcion}
                    onChange={(e) => setDescripcion(e.target.value)}
                  />

                  <label>Precio</label>
                  <input
                    type="number"
                    min="0"
                    step="0.01"
                    value={precio}
                    onChange={(e) => setPrecio(e.target.value)}
                    required
                  />

                  <label>Cantidad</label>
                  <input
                    type="number"
                    min="0"
                    step="1"
                    value={cantidad}
                    onChange={(e) => setCantidad(e.target.value)}
                    required
                  />

                  <button type="submit">
                    {productoEditando ? 'Guardar cambios' : 'Guardar producto'}
                  </button>

                  {productoEditando && (
                    <button type="button" onClick={cancelarEdicion}>
                      Cancelar edición
                    </button>
                  )}

                </form>
              )}

              {usuario.rol === 'usuario' && (
                <p>Consulta los productos disponibles en el inventario.</p>
              )}

              {error && <p className="error">{error}</p>}
              {mensaje && <p className="success">{mensaje}</p>}

              {cargando && <p>Cargando productos...</p>}

              {!cargando && productos.length === 0 && (
                <p className="empty-message">
                  Todavía no hay productos registrados.
                </p>
              )}

              <div className="productos">

                {productosFiltrados.map((producto) => (
                  <article className="producto" key={producto._id}>

                    <h3>{producto.nombre}</h3>
                    <p>{producto.descripcion}</p>
                    <p>
                      <strong>Precio:</strong> ${producto.precio}
                    </p>
                    <p>
                      <strong>Cantidad:</strong> {producto.cantidad}
                    </p>

                    {usuario.rol === 'admin' && (
                      <>
                        <button
                          type="button"
                          onClick={() => prepararEdicion(producto)}
                        >
                          Editar
                        </button>

                        <button
                          type="button"
                          onClick={() => eliminarProducto(producto._id)}
                        >
                          Eliminar
                        </button>
                      </>
                    )}

                  </article>
                ))}

              </div>

            </section>

          </>

        )}

      </main>

    </div>
  );
}

export default App;
