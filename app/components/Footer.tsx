import styles from './Footer.module.css'

export default function Footer() {
  return (
    <footer className={styles.footer} id="contacts">
      <div className={styles.container}>
        <div className={styles.section}>
          <h3 className={styles.brand}>DOLENGA</h3>
          <p className={styles.tagline}>Premium streetwear for the modern individual</p>
        </div>

        <div className={styles.section}>
          <h4 className={styles.heading}>Shop</h4>
          <ul className={styles.links}>
            <li><a href="#catalog">New Arrivals</a></li>
            <li><a href="#catalog">Essentials</a></li>
            <li><a href="#catalog">Sale</a></li>
          </ul>
        </div>

        <div className={styles.section}>
          <h4 className={styles.heading}>Support</h4>
          <ul className={styles.links}>
            <li><a href="#customers">Shipping & Returns</a></li>
            <li><a href="#customers">Size Guide</a></li>
            <li><a href="#customers">FAQ</a></li>
            <li><a href="#contacts">Contact</a></li>
          </ul>
        </div>

        <div className={styles.section}>
          <h4 className={styles.heading}>Follow Us</h4>
          <ul className={styles.links}>
            <li><a href="#">Instagram</a></li>
            <li><a href="#">Twitter</a></li>
            <li><a href="#">Facebook</a></li>
          </ul>
        </div>
      </div>

      <div className={styles.bottom}>
        <div className={styles.bottomContainer}>
          <p className={styles.copyright}>© 2025 DOLENGA WEAR. All rights reserved.</p>
          <div className={styles.legal}>
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
