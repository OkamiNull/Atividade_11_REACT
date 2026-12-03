import './App.css'
import Cabecalho from './componentes/cabecalho'
import Hero from './componentes/hero'
import Carrossel from './componentes/carrossel'
import Mapa from './componentes/mapa'
import Contato from './componentes/contato'
import Rodape from './componentes/rodape'



function App() {

  return (
    <main>
      <div className='container'>
        <Cabecalho />
        <Hero />
        <Carrossel />
        <Mapa />
        <Contato />
        <Rodape />


      </div>
    </main>
  )
}

export default App
