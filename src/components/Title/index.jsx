import styles from "./index.module.scss";

const  Title = ({ H = "h1", children }) => {
  return <H className={styles.title}>{children}</H>;
}

export default Title
