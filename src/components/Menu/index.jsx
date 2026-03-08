import styles from "./index.module.scss";
import { Link } from "react-router-dom";

const Menu = () => {
  return (
    <nav className={styles.menu}>
      <Link className={styles.link} to="/">Home</Link>
    </nav>
  );
};

export default Menu
