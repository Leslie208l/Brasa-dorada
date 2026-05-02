import styles from './Navbar.module.css';

export default function Navbar({ onReserve }) {
  const scrollTo = (id) => {
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav className={styles.nav}>
      <div className={styles.inner}>
        <span className={styles.logo}>Brasa Dorada</span>
        <ul className={styles.links}>
          <li><a onClick={() => scrollTo('#sobre-nosotros')}>Nosotros</a></li>
          <li><a onClick={() => scrollTo('#menu')}>Menú</a></li>
          <li><a onClick={() => scrollTo('#galeria')}>Galería</a></li>
          <li><a onClick={() => scrollTo('#reservaciones')}>Contacto</a></li>
        </ul>
        <button className={styles.cta} onClick={onReserve}>Reservar</button>
      </div>
    </nav>
  );
}
