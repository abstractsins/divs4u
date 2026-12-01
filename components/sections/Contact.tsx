import ContactForm from "@/components/sections/Contact/ContactForm";
import styles from "@/components/MainContent.module.css";
import Connect from "./Contact/Connect";

import { Sections } from "@/constants";

export default function Contact() {
  return (
    <section id={Sections.Contact} className={styles.contactContainer}>
      <div className={styles.sectionTitle}>Let's connect</div>
      <div className={styles.contactBody}>
        <ContactForm />
        <Connect />
      </div>
    </section>
  );
}
