import styles from "./index.module.scss";
import Logo from "../Logo";
import Title from "../Title";
import { Mail, Phone, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <section className={styles.content}>
        <div>
          <Logo  color="#fff" />
          <p>Saúde e cuidado sem barreiras para toda comunidade.</p>
        </div>
        <div>
          <Title H="h4">Contato</Title>
          <p>
            <Mail className={styles.icon}/> contato@medico-dentista.org
          </p>
          <p>
            <Phone className={styles.icon} /> (11) 3000-0000
          </p>
          <p>
            <MapPin className={styles.icon} /> São Paulo, Brasil
          </p>
        </div>
        <div>
          <Title H="h4">Redes Sociais</Title>
          <p>Facebook</p>
          <p>Instagram</p>
          <p>LinkedIn</p>
        </div>
      </section>
      <p className={styles.copyright}>
        © 2025 Médicos e Dentistas pela Comunidade. Todos os direitos
        reservados.
      </p>
    </footer>
  );
};

export default Footer
