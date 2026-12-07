import ContactForm from "@/components/sections/Contact/ContactForm";
import styles from "@/components/MainContent.module.css";
import Connect from "./Contact/Connect";

import { Sections } from "@/constants";
import { contact } from "@/app/content/strings";

export default function Contact() {
  const [prefix, accent] = contact.sectionLabel.split(" ");

  return (
    <section id={Sections.Contact} className={styles.contactContainer}>
      <h2 className="sr-only">
        Contact Daniel
      </h2>
      <h3 className={styles.contactSectionTitle}>
        {prefix}{" "}
        <span className={styles.contactSectionTitleAccent}>{accent}</span>
      </h3>
      <div className={styles.contactBody}>
        <ContactForm />
        <Connect />
      </div>
    </section>
  );
}
