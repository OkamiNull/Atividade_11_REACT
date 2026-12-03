import Styles from './css/mapa.module.css'


function Mapa() {
  return (
    <section className={Styles.localizacao_loja} id="endereco">
                <div className={Styles.localizacao_conteudo}>
                    <div className={Styles.caixa_mapa}>
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3658.0772718167385!2d-46.69711588497678!3d-23.529759384698516!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94cef879d71e2171%3A0x8674ce8702b8d4ab!2sR.%20Tito%2C%2054%20-%20Vila%20Romana%2C%20S%C3%A3o%20Paulo%20-%20SP%2C%2005051-000!5e0!3m2!1spt-BR!2sbr!4v1680000000000!5m2!1spt-BR!2sbr"
                            allowfullscreen=""
                            loading="lazy"
                            referrerpolicy="no-referrer-when-downgrade"
                            title="Mapa da loja">
                        </iframe>
                    </div>

                    <div className={Styles.caixa_texto_local}>
                        <h2>Visite nossa loja</h2>
                        <p>
                            Estamos na Rua Tito, 54 - Pompéia, próximo ao teatro Cacilda Becker. Em um espaço de 500 m², reunimos uma ampla variedade de instrumentos em um ambiente agradável para toda a família.
                        </p>
                    </div>
                </div>
    </section>
  )
}

export default Mapa