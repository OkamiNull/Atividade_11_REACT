import Styles from './css/cabecalho.module.css'

function Cabecalho() {
  return (
    <header className={Styles.header_principal}>
            <nav className={Styles.nav_menu}>
                <ul>
                    <li><a href="#inicio">Home</a></li>
                    <li><a href="#sobre">Quem Somos</a></li>
                    <li><a href="#instrumentos">Instrumentos</a></li>
                    <li><a href="#endereco">Endereço</a></li>
                    <li><a href="#contato">Contato</a></li>
                </ul>
            </nav>
        </header>
  )
}

export default Cabecalho