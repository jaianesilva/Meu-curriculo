
import fotoPerfil from '../assets/perfil.jpg'


function Header() {


  return (
    <header>
      <img src={fotoPerfil} alt="Foto de perfil" />
      

      <h1>Jaiane Silva Pinto</h1>
      <h3>Desenvolvedora Front-End</h3>
    </header>
  )
}

export default Header