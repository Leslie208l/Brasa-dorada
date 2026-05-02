import styles from './Hero.module.css';

export default function Hero({ onReserve }) {
  const scrollToMenu = () => {
    document.querySelector('#menu')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className={styles.hero}>
      <div className={styles.bg} />
      <div className={styles.pattern} />
      <div className={styles.content}>
        <p className={styles.eyebrow}>Desde 1998 · Durango, México</p>
        <h1 className={styles.title}>
          Una <em>experiencia</em><br />sin igual
        </h1>
        <p className={styles.sub}>
          Cocina de autor que celebra los sabores del norte de México con técnica contemporánea y productos de temporada.
        </p>
        <div className={styles.actions}>
          <button className={styles.btnPrimary} onClick={onReserve}>Hacer reservación</button>
          <button className={styles.btnOutline} onClick={scrollToMenu}>Ver menú</button>
        </div>
      </div>
      <div className={styles.scroll}>
        <span>Descubrir</span>
        <div className={styles.scrollLine} />
      </div>
    </div>
  );
}
