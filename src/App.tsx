import { BrowserRouter } from 'react-router-dom';
import Hero from './components/Hero';
import ComoFunciona from './components/ComoFunciona';
import DemoGancho from './components/DemoGancho';
import Oferta from './components/Oferta';
import Garantia from './components/Garantia';
import CtaFinal from './components/CtaFinal';

export default function App() {
  return (
    <BrowserRouter>
      <div style={{ minHeight: '100vh' }}>
        <Hero />
        <ComoFunciona />
        <DemoGancho />
        <Oferta />
        <Garantia />
        <CtaFinal />
      </div>
    </BrowserRouter>
  );
}
