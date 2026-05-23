import './App.css'
import Header from './Components/Header'
import Sobre from './Components/Sobre'
import Experiencia from './Components/Experiencia'
import Formacao from './Components/Formacao'
import Habilidades from './Components/Habilidades'
import Footer from './Components/Footer'

function App() {
  return (
    <div className="container">
      <Header />
      <Sobre />
      <Experiencia />
      <Formacao />
      <Habilidades />
      <Footer />
    </div>
  )
}

export default App