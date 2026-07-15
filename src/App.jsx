import Header from './components/Header';
import Hero from './components/Hero';
import Ticker from './components/Ticker';
import Services from './components/Services';
import './App.css';

export default function App() {
  return (
    <div className="page">
      <Header />
      <Hero />
      <Ticker />
      <Services />
    </div>
  );
}
