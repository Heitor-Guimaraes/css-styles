import styles from './GlassPanel.module.css';

function GlassPanel() {
  return (
    <article className={styles.panel}>
      <span className={styles.badge}>CSS Module</span>
      <h2>Glass Panel</h2>
      <p>
        Aqui o estilo fica escopado no componente com classes locais, evitando
        conflitos globais.
      </p>
      <button type="button" className={styles.cta}>
        Explorar
      </button>
    </article>
  );
}

export default GlassPanel;
