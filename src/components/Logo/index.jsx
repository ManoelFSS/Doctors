import styles from "./index.module.scss";
import Title from "../Title";
import Image from "../../assets/images/heart.png";

const Logo = () => {
  return (
    <section className={styles.logo}>
      <img src={Image} alt="Logo, coração verde" />
      <Title H="h2" >
        Médicos & Dentistas
      </Title>
    </section>
  );
};

export default Logo