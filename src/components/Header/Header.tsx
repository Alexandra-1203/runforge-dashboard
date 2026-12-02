import styles from "./Header.module.css";

function Header() {
  return (
    <header id="top" className={styles.header}>
      <div className={styles.headerInner}>
        <a href="#top" className={styles.brand} aria-label="Runforge">
          <span className={styles.mark} aria-hidden="true">
            <svg
              viewBox="0 0 32 32"
              xmlns="http://www.w3.org/2000/svg"
              width="32"
              height="32"
            >
              <rect width="32" height="32" rx="10" fill="#081A33" />
              <path
                d="M9.2 20.7h13.1a4.3 4.3 0 0 0 .3-8.6 6.3 6.3 0 0 0-11.9 1.1A3.9 3.9 0 0 0 9.2 20.7Z"
                fill="#fff"
              />
            </svg>
          </span>

          <span className={styles.brandWord}>runforge</span>
        </a>
      </div>
    </header>
  );
}

export default Header;
