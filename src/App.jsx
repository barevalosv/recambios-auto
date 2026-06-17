import Header from './components/Header';
import Navbar from './components/Navbar';
import MainContent from './components/MainContent';
import Footer from './components/Footer';
import './App.css';

function App() {
  return (
    <>
      <Header />       {/* ¡Asegúrate de que aquí dice Header y no Footer! */}
      <Navbar />
      <MainContent />
      <Footer />       {/* Aquí va el Footer al final */}
    </>
  );
}

export default App;