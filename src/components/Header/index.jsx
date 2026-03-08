import { useState, useEffect } from "react";
import styles from "./index.module.scss";
import Logo from "../Logo";
import Button from "../Button";
import Menu from "../Menu";
import { TextAlignJustify } from "lucide-react";
import { Link } from "react-router-dom";


const Header = () => {
  const [toggle, setToggle] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 1000) {
        setToggle(true);
      } else {
        setToggle(false);
      }
    };

    handleResize(); // roda quando carregar

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <div className={styles.header}>
      <Logo />

      <div className={styles.right} style={{ width: toggle ? "260px" : "0" }}>
        <Menu />
        <Link className={styles.link} to="/register">
          <Button>Seja Voluntário</Button>
        </Link>
      </div>

      <div className={styles.mobile}>
        <Button
          onClick={() => {
            setToggle(!toggle);
          }}
        >
          <TextAlignJustify />
        </Button>
      </div>
    </div>
  );
};

export default Header;
