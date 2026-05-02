import { stats } from '../data/menuData';
import styles from './About.module.css';
import labrasaImage from '../../imagenes/labrasa.png';

export default function About() {
  return (
    <div id="sobre-nosotros" className={styles.section}>
      <div className={styles.inner}>
        <div className={styles.text}>
          <span className="section-label">Nuestra historia</span>
          <h2 className="section-title">Pasión por el<br />buen sabor</h2>
          <div className="section-divider" />
          <p>Desde hace más de 25 años, Brasa Dorada ha sido sinónimo de cocina honesta y memorable en el corazón de Durango. Nació de la visión del chef Rodrigo Méndez de respetar el producto y transformarlo con fuego y técnica.</p>
          <p>Cada platillo cuenta una historia: del campo a la mesa, de la tradición a la innovación. Trabajamos con productores locales para garantizar frescura e ingredientes de temporada en cada temporada del año.</p>
          <div className={styles.stats}>
            {stats.map((s) => (
              <div key={s.label} className={styles.stat}>
                <div className={styles.statNum}>{s.num}</div>
                <div className={styles.statLabel}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
        <div className={styles.imageBox}>
          <div className={styles.imageInner}>
            <img src={labrasaImage} alt="labrasa" />
          </div>
        </div>
      </div>
    </div>
  );
}
