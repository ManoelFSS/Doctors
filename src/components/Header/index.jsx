import styles from "./index.module.scss";
import Logo from "../Logo";
import Button from "../Button";
import Menu from "../Menu";

const Header = () => {
  return (
    <div className={styles.header}>
      <Logo />
      <div className={styles.right}>
        <Menu />
        <Button>Seja Voluntário</Button>
      </div>
    </div>
  );
};

export default Header;