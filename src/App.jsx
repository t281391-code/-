import Header from './components/Header';
import Hero from './components/Hero';
import Marquee from './components/Marquee';
import FoodService from './components/Food service';
import CTA from './components/CTA';
import './App.css';
import Come from './components/Come';
import Shop from './components/Shop';
import Borning from './components/Borning';
import Borning1 from './components/Borning1';
import Footer1 from './components/Footer1';
import Footer2 from './components/Footer2';

function App() {
  return (
    <div className="w-full overflow-x-hidden">
      <Header />
      <Hero />
      <Marquee />
      <CTA />
      <FoodService />
      <Come />
      <Shop />
      <Borning />
      <Borning1 />
      <Footer1 />
      <Footer2 />
    </div>
  );
}

export default App;
