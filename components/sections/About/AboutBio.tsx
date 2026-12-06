import styles from "./AboutBio.module.css";
import AboutIntro from "./AboutIntro";
import Engineering from "./Engineering";
import Impact from "./Impact";

export default function AboutBio() {
  return (
    <div className={styles.bioRightWrapper}>
      <AboutIntro />

      <Engineering />

      <Impact />
    </div>
  );
}
