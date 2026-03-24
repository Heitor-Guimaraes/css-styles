import './App.css';
import ClassicCard from './components/ClassicCard';
import GlassPanel from './components/GlassPanel';
import NeonTicket from './components/NeonTicket';

function App() {
  return (
    <main className="app-shell">
      <header className="hero">
        <h1>3 Componentes React, 3 Estilos CSS</h1>
        <p>Cada card abaixo usa uma abordagem visual diferente.</p>
      </header>

      <section className="grid">
        <ClassicCard />
        <GlassPanel />
        <NeonTicket />
      </section>
    </main>
  );
}

export default App;
