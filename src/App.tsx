// src/App.tsx
import Mapa from './components/Mapa';
import styles from './App.module.css';

function App() {
  return (
    <div className={styles.container}>
      <h1>Logística Fortaleza</h1>
      <p>Sistema de roteamento com Algoritmo de Dijkstra</p>
      
      {/* Aqui inserimos o componente que acabamos de criar */}
      <Mapa /> 
    </div>
  )
}

export default App