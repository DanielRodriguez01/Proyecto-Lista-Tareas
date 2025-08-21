import './App.css'
import imagenLogo from './imagenes/freecodecamp-logo.png'
import ListaDeTareas from './Componentes/ListadeTareas'


function App() {

  return (
    
      <div className='aplicacion-tareas'>

        <div className='freecodecamp-logo-contenedor'>
          
          <img 
          src={imagenLogo}
          className='freecodecamp-logo' />

        </div>

        <div className='tarea-lista-principal'>
          <h1>Mis Tareas</h1>
          <ListaDeTareas/>
        </div>
        
      </div>
      
    
  )
}

export default App
