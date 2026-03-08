import styles from "./index.module.scss";
import Button from "../../Button";

const RegisterForm = () => {
  return (
    <form className={styles.form} action="#">
      <h4>Inscrição para Voluntários</h4>
      <section className={styles.personal}>
        <label>Dados Pessoais</label>
        <div>
          <div className={styles.topInput}>
            <input type="text" placeholder="Seu Nome *" />
            <input type="text" placeholder="Seu Email *" />
          </div>
          <input type="text" placeholder="Seu Telefone *" />
        </div>
      </section>

      <section className={styles.message}>
        <label>Mensagem Adicional</label>
        <div>
          <textarea placeholder="Conte-nos porque você quer ser voluntario..."></textarea>
        </div>
      </section>
      <div className={styles.button}>
        <p>Entraremos em contato para mais informações</p>
        <Button>Enviar Inscrição</Button>
      </div>
    </form>
  );
}

export default RegisterForm

