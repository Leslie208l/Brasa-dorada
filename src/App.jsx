import './styles/globals.css';
import { useToast } from './hooks/useToast';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Menu from './components/Menu';
import Gallery from './components/Gallery';
import Reservations from './components/Reservations';
import Footer from './components/Footer';
import Toast from './components/Toast';

export default function App() {
  const { toast, showToast } = useToast();

  const scrollToRes = () => {
    document.querySelector('#reservaciones')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <Navbar onReserve={scrollToRes} />
      <Hero onReserve={scrollToRes} />
      <About />
      <Menu />
      <Gallery />
      <Reservations showToast={showToast} />
      <Footer />
      <Toast message={toast.message} visible={toast.visible} />
    </>
  );
}
