
import './App.css'
import { BotaoExterno } from './components/BotaoExterno'
import { BotaoModule } from './components/BotaoModule'
import { BotaoStyled } from './components/BotaoStyled'

function App() {


  return (


    <>

      <BotaoExterno></BotaoExterno>

      <BotaoModule></BotaoModule>

      <button className='myButton'>Clique aqui - botao externo 2</button>

      <BotaoStyled />

    </>
  )
}

export default App
