const neonStyles = {
  card: {
    borderRadius: '8px',
    padding: '16px',
    background: '#fff3e8',
    border: '1px solid #ffc998',
    color: '#7a3e06',
    display: 'flex',
    flexDirection: 'column',
    gap: '8px'
  },
  tag: {
    display: 'inline-block',
    fontSize: '12px',
    color: '#8a4306',
    background: '#ffd8b5',
    padding: '3.2px 6.4px',
    borderRadius: '4px'
  },
  title: {
    margin: 0,
    color: '#7a3e06'
  },
  text: {
    margin: 0,
    color: '#8a4b10',
    lineHeight: 1.4
  },
  button: {
    marginTop: 'auto',
    alignSelf: 'flex-start',
    border: '1px solid #d97706',
    borderRadius: '4px',
    padding: '6.4px 11.2px',
    background: '#d97706',
    color: '#fff',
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
