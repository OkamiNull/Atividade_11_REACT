import Styles from './css/contato.module.css'
import Imagem from '../assets/whats.png'
import Imagem2 from '../assets/insta.png'
import Imagem3 from '../assets/face.png'


function Contato() {
  return (
    <section className={Styles.contato_redes} id="contato">
                <div className={Styles.contato_container}>
                    <div className={Styles.formulario_contato}>
                        <form action="#" method="post">
                            <label htmlFor="nome">Entre com o seu nome:</label>
                            <input type="text" id="nome" name="nome" placeholder="Digite seu nome aqui:"/>

                            <label htmlFor="email">Entre com o seu e-mail:</label>
                            <input type="email" id="email" name="email" placeholder="Digite seu email aqui:"/>

                            <textarea id="pedido" name="pedido" rows="5" placeholder="Faça seu pedido por aqui:"></textarea>

                            <button type="submit">Enviar</button>
                        </form>
                    </div>

                    <div className={Styles.redes_sociais_destaque}>
                        <h3>Acesse também nossas redes sociais:</h3>
                        <div className={Styles.icones_grandes}>
                            <a href="#" aria-label="WhatsApp"><img src={Imagem} alt="WhatsApp"/></a>
                            <a href="#" aria-label="Instagram"><img src={Imagem2} alt="Instagram"/></a>
                            <a href="#" aria-label="Facebook"><img src={Imagem3} alt="Facebook"/></a>
                        </div>
                    </div>
                </div>
            </section>
  )
}

export default Contato