import Tarjeta from './Tarjeta';
import Navbar from './Navbar';

function App() {
  return (
    <div id='root'>
      <Navbar />
      <div className='contenedor_contenido'>
        <h1>Tarjeta de Presentación</h1>
        {/* Renderizamos el componente Tarjeta */}
        <Tarjeta />
      </div>
    </div>
  );
}

export default App;