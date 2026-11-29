import ContactForm from "@/components/sections/Contact/ContactForm";
import styles from "@/components/MainContent.module.css";
import Connect from "./Contact/Connect";

import { useEnterToNext } from "@/hooks/useEnterToNext";
import { Sections } from "@/constants";

export default function Contact() {
  useEnterToNext(Sections.Contact);

  return (
    <section id={Sections.Contact} className={styles.contactContainer}>
      <div className={styles.contactBody}>
        <ContactForm />
        <Connect />
      </div>
    </section>
  );
}
