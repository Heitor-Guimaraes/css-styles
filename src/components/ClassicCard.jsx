import './ClassicCard.css';

function ClassicCard() {
  return (
    <article className="classic-card">
      <span className="label">CSS tradicional</span>
      <h2>Classic Card</h2>
      <p>
        Componente estilizado por arquivo CSS comum, com classes reutilizaveis
        e visual limpo.
      </p>
      <button type="button">Saiba mais</button>
    </article>
  );
}

export default ClassicCard;
