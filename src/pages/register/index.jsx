import styles from "./index.module.css";
import Title from "../../components/Title";
import Card from "../../components/Card";
import RegisterForm from "../../components/Forms/registerForm";

const Register = () => {
  return (
    <section>
      <section className={styles.Voluntary}>
        <Title H="h3">Seja Voluntário</Title>
        <p>
          Junte-se a nós e faça a diferença na vida de pessoas que precisam{" "}
        </p>
        <div className={styles.cards}>
          <Card>
            <Title H="h4">Impacto Direto</Title>
            <p>Sua dedicação salva vidas e transforma comunidades</p>
          </Card>

          <Card>
            <Title H="h4">Crescimento Pessoal</Title>
            <p>Desenvolva habilidades e cresça profissionalmente</p>
          </Card>

          <Card>
            <Title H="h4">Comunidade</Title>
            <p>Faça parte de uma rede de profissionais comprometidos</p>
          </Card>
        </div>
      </section>

      <section className={styles.form}>
        <RegisterForm />
      </section>
    </section>
  );
}


export default Register