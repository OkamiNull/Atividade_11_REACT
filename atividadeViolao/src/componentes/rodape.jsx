import Styles from './css/rodape.module.css'
import Imagem from '../assets/whats.png'
import Imagem2 from '../assets/insta.png'
import Imagem3 from '../assets/face.png'


function Rodape() {
  return (
    <footer className={Styles.rodape_site}>
            <div className={Styles.rodape_conteudo}>
                <p>
                    <strong>Nossa Loja - Instrumentos Musicais</strong><br/>
                    Rua Tito, 54 - Lapa<br/>
                    São Paulo - Brasil
                </p>
                <div className={Styles.icones_pequenos}>
                    <a href="#" aria-label="WhatsApp"><img src={Imagem} alt="WhatsApp"/></a>
                    <a href="#" aria-label="Instagram"><img src={Imagem2} alt="Instagram"/></a>
                    <a href="#" aria-label="Facebook"><img src={Imagem3} alt="Facebook"/></a>
                </div>
            </div>
        </footer>
  )
}

export default Rodape