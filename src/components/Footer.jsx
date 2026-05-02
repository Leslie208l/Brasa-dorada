import styles from './Footer.module.css';

export default function Footer() {
  const scrollTo = (id) => document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.brand}>
          <span className={styles.logo}>Brasa Dorada</span>
          <p>Cocina de autor inspirada en los sabores del norte de México. Una experiencia para todos los sentidos.</p>
        </div>
        <div className={styles.col}>
          <h4>Menú</h4>
          <ul>
            <li onClick={() => scrollTo('#menu')}>Entradas</li>
            <li onClick={() => scrollTo('#menu')}>Principales</li>
            <li onClick={() => scrollTo('#menu')}>Postres</li>
            <li onClick={() => scrollTo('#menu')}>Bebidas</li>
          </ul>
        </div>
        <div className={styles.col}>
          <h4>Restaurante</h4>
          <ul>
            <li onClick={() => scrollTo('#sobre-nosotros')}>Nosotros</li>
            <li onClick={() => scrollTo('#galeria')}>Galería</li>
            <li onClick={() => scrollTo('#reservaciones')}>Reservaciones</li>
          </ul>
        </div>
        <div className={styles.col}>
          <h4>Contacto</h4>
          <ul>
            <li>6182219985</li>
            <li>lesliesosa080305@gmail.com</li>
            <li>Durango, México</li>
          </ul>
        </div>
      </div>
      <div className={styles.bottom}>
        <p>© 2026 Brasa Dorada. Todos los derechos reservados.</p>
      </div>
    </footer>
  );
}
