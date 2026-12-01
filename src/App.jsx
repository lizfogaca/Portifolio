import './App.css'
import Perfil from './perfil'
import Sobre from './sobre'
import Rodape from './rodape'
import Projetos from './Projetos/Projeto.jsx'
import {useState} from'React'



function App (props){
  //array
  const[projetos, setProjetos] = useState ([      /*parametriza uma lista de itens*/
    {linkprojeto:"site",caminhodaimg:"src/assets/mentes.png"},
    {linkprojeto:"site",caminhodaimg:"src/assets/ti.png"},
    {linkprojeto:"site",caminhodaimg:"src/assets/aula.png"},
  ])   
  
  //let links = ["home","sobre mim","projetos"]
    let links = [
      { href: "https://www.google.com/", nome: "home"},
      { href: "https://www.youtube.com/", nome: "sobre mim"},
      { href: "https://www.facebook.com/", nome: "projetos"},
      ]
  return (
  <div className ="pagina">
    <nav className="menu">
      <span className="logo">🌐Liz🌐</span>

<ul className='links'>{
  links.map((itens) => {
    return <li> <a href={itens.href}>{itens.nome}</a></li>
  })
}   
</ul>
    </nav>
   <main className="conteudo">
    <Perfil />  {/*Mostra a secao de perfil*/}
    <Sobre />   {/*Mostra a secao sobre mim */}
    <Projetos projetos={projetos} />
   </main>
   <Rodape /> {/*Rodapé - parte de baixo da pagina  */}
   </div>
  )
}  

export default App