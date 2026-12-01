import imagem from './assets/computer.png'

function Perfil() {
    return(
        <section className="perfil">
            
            <div className="texto">
                <h1>Meu nome é Lizandra</h1>
                
                <h2>Sou desenvolvedor web</h2>                

                <button className = "Botao">Saiba mais</button>
            </div>
            
            <div className="imagem">
            <img src={imagem} alt="ilustracao" />
            </div>
        </section>
    )
}
export default Perfil