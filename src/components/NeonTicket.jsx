const neonStyles = {
  card: {
    borderRadius: '8px',
    padding: '1rem',
    background: '#ffffff',
    border: '1px solid #cccccc',
    color: '#222',
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem'
  },
  tag: {
    display: 'inline-block',
    fontSize: '0.74rem',
    color: '#333',
    background: '#eeeeee',
    padding: '0.2rem 0.4rem',
    borderRadius: '4px'
  },
  title: {
    margin: 0,
    color: '#222'
  },
  text: {
    margin: 0,
    color: '#444',
    lineHeight: 1.4
  },
  button: {
    marginTop: 'auto',
    alignSelf: 'flex-start',
    border: '1px solid #999',
    borderRadius: '4px',
    padding: '0.4rem 0.7rem',
    background: '#f0f0f0',
    color: '#222',
    cursor: 'pointer'
  }
};

function NeonTicket() {
  return (
    <article style={neonStyles.card}>
      <span style={neonStyles.tag}>INLINE STYLE</span>
      <h2 style={neonStyles.title}>Neon Ticket</h2>
      <p style={neonStyles.text}>
        Este componente usa estilos inline com objeto JavaScript para controlar
        todo o visual no proprio arquivo.
      </p>
      <button type="button" style={neonStyles.button}>
        Ativar
      </button>
    </article>
  );
}

export default NeonTicket;
