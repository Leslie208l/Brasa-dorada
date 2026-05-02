import { useState } from 'react';
import { contactInfo } from '../data/menuData';
import styles from './Reservations.module.css';

const TIME_SLOTS = [
  '1:00 PM','1:30 PM','2:00 PM','2:30 PM','3:00 PM',
  '7:00 PM','7:30 PM','8:00 PM','8:30 PM','9:00 PM','9:30 PM','10:00 PM',
];

const OCCASIONS = [
  'Sin ocasión especial','Cumpleaños','Aniversario','Cena de negocios',
  'Graduación','Propuesta de matrimonio','Otra',
];

const GUESTS = [
  '1 persona','2 personas','3 personas','4 personas','5 personas',
  '6 personas','7-10 personas','Grupo especial (10+)',
];

const minDate = () => {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  return d.toISOString().split('T')[0];
};

export default function Reservations({ showToast }) {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    fname: '', lname: '', email: '', phone: '',
    date: '', time: '', guests: '2 personas', occasion: '', notes: '',
  });

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const handleSubmit = () => {
    if (!form.fname) return showToast('Por favor ingresa tu nombre');
    if (!form.email || !form.email.includes('@')) return showToast('Por favor ingresa un correo válido');
    if (!form.date) return showToast('Por favor selecciona una fecha');
    if (!form.time) return showToast('Por favor selecciona una hora');
    setSubmitted(true);
  };

  const reset = () => {
    setSubmitted(false);
    setForm({ fname: '', lname: '', email: '', phone: '', date: '', time: '', guests: '2 personas', occasion: '', notes: '' });
  };

  return (
    <div id="reservaciones" className={styles.section}>
      <div className={styles.inner}>
        <div className={styles.info}>
          <span className="section-label">Resérvanos tu mesa</span>
          <h2 className={`section-title ${styles.infoTitle}`}>
            Una noche<br /><em>inolvidable</em><br />te espera
          </h2>
          <div className="section-divider" />
          <p>Haz tu reservación con anticipación y asegura tu mesa en Brasa Dorada. Para grupos de más de 10 personas, contáctanos directamente.</p>
          <div className={styles.details}>
            {contactInfo.map((c) => (
              <div key={c.title} className={styles.row}>
                <div className={styles.icon}>{c.icon}</div>
                <div className={styles.rowText}>
                  <strong>{c.title}</strong>
                  {c.detail}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className={styles.card}>
          {!submitted ? (
            <div>
              <div className={styles.formRow}>
                <div className={styles.group}>
                  <label>Nombre</label>
                  <input type="text" placeholder="Tu nombre" value={form.fname} onChange={set('fname')} />
                </div>
                <div className={styles.group}>
                  <label>Apellido</label>
                  <input type="text" placeholder="Tu apellido" value={form.lname} onChange={set('lname')} />
                </div>
              </div>
              <div className={styles.formRow}>
                <div className={styles.group}>
                  <label>Correo electrónico</label>
                  <input type="email" placeholder="correo@ejemplo.com" value={form.email} onChange={set('email')} />
                </div>
                <div className={styles.group}>
                  <label>Teléfono</label>
                  <input type="tel" placeholder="+52 618 000 0000" value={form.phone} onChange={set('phone')} />
                </div>
              </div>
              <div className={styles.formRow}>
                <div className={styles.group}>
                  <label>Fecha</label>
                  <input type="date" min={minDate()} value={form.date} onChange={set('date')} />
                </div>
                <div className={styles.group}>
                  <label>Hora</label>
                  <select value={form.time} onChange={set('time')}>
                    <option value="">Seleccionar</option>
                    {TIME_SLOTS.map((t) => <option key={t}>{t}</option>)}
                  </select>
                </div>
              </div>
              <div className={styles.group}>
                <label>Número de personas</label>
                <select value={form.guests} onChange={set('guests')}>
                  {GUESTS.map((g) => <option key={g}>{g}</option>)}
                </select>
              </div>
              <div className={styles.group}>
                <label>Ocasión especial (opcional)</label>
                <select value={form.occasion} onChange={set('occasion')}>
                  {OCCASIONS.map((o) => <option key={o}>{o}</option>)}
                </select>
              </div>
              <div className={styles.group}>
                <label>Notas adicionales</label>
                <textarea placeholder="Alergias, solicitudes especiales..." value={form.notes} onChange={set('notes')} />
              </div>
              <button className={styles.submit} onClick={handleSubmit}>Confirmar reservación →</button>
            </div>
          ) : (
            <div className={styles.success}>
              <div className={styles.check}>✓</div>
              <h3>¡Reservación recibida!</h3>
              <p>Te enviaremos una confirmación a tu correo en los próximos minutos. ¡Nos vemos pronto!</p>
              <button className={styles.resetBtn} onClick={reset}>Hacer otra reservación</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
