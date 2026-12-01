import './Projeto.css'
   //acessa os projetos de props e armazena em uma variavel chamada de projetos//

   function Projetos (props) {
    const projetos = props.projetos      

    return(
        <section className="secao-projeto">

        <h1>Projetos</h1>

        <ul className="lista-de-projetos">
            {
            projetos.map((projetodavez, indice) => {                
                return(
                    <li key={indice}>
                        <a href={projetodavez.linkprojeto}>Link do projeto</a>
                        <img src={projetodavez.caminhodaimg} alt=""/>
                    </li>
                 )
                })
             }
         </ul>
        </section>  
    )
    }     

export default Projetos