import Styles from './css/carrossel.module.css'
import Imagem from '../assets/guitarrinha.jpg'

function Carrossel() {
  return (
    <section className={Styles.vitrine_produtos} id="instrumentos">
                <div className={Styles.grid_produtos}>
                    <article className={Styles.card_produto}>
                        <img src={Imagem} alt="Violão Yamaha C70 II"/>
                        <h3>VIOLÃO YAMAHA C70 II CLÁSSICO NYLON ACÚSTICO NATURAL BRILHANTE</h3>
                        <p className={Styles.preco}>R$ 989,50</p>
                    </article>

                    <article className={Styles.card_produto}>
                        <img src={Imagem} alt="Violão Yamaha C70 II"/>
                        <h3>VIOLÃO YAMAHA C70 II CLÁSSICO NYLON ACÚSTICO NATURAL BRILHANTE</h3>
                        <p className={Styles.preco}>R$ 989,50</p>
                    </article>

                    <article className={Styles.card_produto}>
                        <img src={Imagem} alt="Violão Yamaha C70 II"/>
                        <h3>VIOLÃO YAMAHA C70 II CLÁSSICO NYLON ACÚSTICO NATURAL BRILHANTE</h3>
                        <p className={Styles.preco}>R$ 989,50</p>
                    </article>

                    <article className={Styles.card_produto}>
                        <img src={Imagem} alt="Violão Yamaha C70 II"/>
                        <h3>VIOLÃO YAMAHA C70 II CLÁSSICO NYLON ACÚSTICO NATURAL BRILHANTE</h3>
                        <p className={Styles.preco}>R$ 989,50</p>
                    </article>
                </div>
            </section>
  )
}

export default Carrossel