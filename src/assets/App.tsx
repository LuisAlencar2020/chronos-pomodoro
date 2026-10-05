// PascalCase
// App
// ExemploDeComponente

//import {Fragment} from 'react/jsx-runtime';

// Utilizando esse recurso Fragmente, quando você entrar no navegado ele não vai aparece dentro do inspecionar, 
// ou pode se usar somente <> que, que isso facilita muito no usuo de componentes, e não vai aparecer no inspecionar do navegador, 
// e isso é muito bom para não poluir o código.
import './styles/thema.css'
import './styles/global.css'
import { Heading } from './components/Heading';

//import { Heading } from './components/Heading'; 
//import { House, Moon, RotateCcwClock, Settings, Sun, Timer} from 'lucide-react'; 
//Obs: eu tinha colocado esses dois aqui para um exemplo, eles estavam listando o conteúdo dos botões na tela

// Obs: todas as vezes que eu quiser colocar no Heading a linguagem javascript tenho que colocar {} e 
// dentro colocar o nome do componente, que no caso é Heading, e para colocar o texto dentro do componente 
// Heading eu tenho que colocar entre as tags de abertura e fechamento do componente, ou seja, entre <Heading> e </Heading>.


export function App() {
    console.log('Oi');

  return (
<>
    <Heading>
        <section>LOGO</section>
    </Heading>

    <Heading>
        <section>MENU</section>
    </Heading>

      <Heading>
        <section>FORM</section>
      </Heading>

      <Heading>
        <section>FOOTER</section>
      </Heading>
    </>
  );
}