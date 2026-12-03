import Styles from './css/hero.module.css'
import Imagem from '../assets/loja.jpg'

function Hero() {
  return (
    <section className={Styles.hero_loja} id="inicio">
                <div className={Styles.hero_conteudo}>
                    <div className={Styles.caixa_texto} id="sobre">
                        <h2>Nossa Loja - Instrumentos Musicais</h2>
                        <p>
                            Aqui você encontra instrumentos para quem gosta de música de verdade. Temos violões, guitarras, teclados, baterias e muito mais, com opções para iniciantes e para quem já toca há anos. Escolha o que combina com você e venha conhecer nossa loja.
                        </p>
                    </div>

                    <div className={Styles.caixa_imagem}>
                        <img src={Imagem} alt="Interior da loja de instrumentos"/>
                    </div>
                </div>
            </section>
  )
}

export default Hero