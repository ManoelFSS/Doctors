import styles from "./index.module.scss";
import Button from "../../components/Button";
import Title from "../../components/Title";
import Card from "../../components/Card";
import {Stethoscope} from 'lucide-react'

import Image from "../../assets/images/doctor.png";

const Home = () => {
  return (
    <>
      <section className={styles.banner}>
        <div className={styles.left}>
          <div className={styles.content}>
            <div>
              <Button>
                <Stethoscope /> Saúde para todos
              </Button>
            </div>
            <Title H="h1">Saúde e cuidado sem barreiras</Title>
            <p className={styles.description}>
              Um projeto dedicado a oferecer atendimento médico e odontológico
              gratuito para pessoas que mais precisam na nossa comunidade.
            </p>
            <div className={styles.buttons}>
              <Button>Seja Voluntário</Button>
              <Button>Como Ajudar</Button>
            </div>
          </div>
        </div>
        <section className={styles.right}>
          <div className={styles.image}>
            <img src={Image} alt="Medico e Dentista" />
          </div>
        </section>
      </section>

      <section className={styles.mission}>
        <Title H="h3">Nossa Missão</Title>
        <p>
          Transformar vidas através do acesso universal a saúde de qualidade
        </p>
        <div className={styles.cards}>
          <Card>
            <Title H="h4">Acesso Equitativo</Title>
            <p>
              Garantir que todos tenham acesso a cuidados de saúde de qualidade,
              independentemente de sua condição financeira.
            </p>
          </Card>

          <Card>
            <Title H="h4">Comunidade Forte</Title>
            <p>
              Construir uma rede de profissionais de saúde dedicados a servir
              com compaixão e profissionalismo.
            </p>
          </Card>

          <Card>
            <Title H="h4">Bem-estar Total</Title>
            <p>
              Oferecer atendimento integral em medicina geral e odontologia para
              melhorar a qualidade de vida.
            </p>
          </Card>
        </div>
      </section>

      <section className={styles.Impacto}>
        <Title H="h3">Nosso Impacto</Title>
        <p>
          Transformando a saúde de nossa comunidade, um paciente de cada vez
        </p>
        <div className={styles.cards}>
          <Card>
            <Title H="h4">2,500+</Title>
            <p>Pessoas Atendidas</p>
          </Card>

          <Card>
            <Title H="h4">150+</Title>
            <p>Profissionais Voluntários</p>
          </Card>

          <Card>
            <Title H="h4">98%</Title>
            <p>Satisfação dos Pacientes</p>
          </Card>

          <Card>
            <Title H="h4">5+</Title>
            <p>Anos de Dedicação</p>
          </Card>
        </div>
      </section>
    </>
  );
};

export default Home;