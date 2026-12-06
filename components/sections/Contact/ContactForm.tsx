"use client";

import styles from "./ContactForm.module.css";

import { useState, useEffect, useRef } from "react";
import Loader from "@/components/ui/Loader";

import emailjs from "@emailjs/browser";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import ScreenGuard from "@/components/ui/ScreenGuard";
import Loaded from "@/components/ui/Loaded";
import { animationControls } from "@/constants";

gsap.registerPlugin(ScrollTrigger);

type Validity = Record<keyof ContactForm, boolean>;

interface ContactForm {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormError {
  field: keyof ContactForm;
  msg: string;
}

const emptyForm: ContactForm = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

export default function ContactForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const isFlipLockedRef = useRef(false);
  const flipAnimationRef = useRef<gsap.core.Tween | null>(null);
  const contactTriggerRef = useRef<ScrollTrigger | null>(null);
  const isContactInViewRef = useRef(false);

  const [formError, setFormError] = useState<FormError | undefined>();
  const [isFormAwake, setFormAwake] = useState(false);
  const [isFormFocused, setFormFocused] = useState(false);

  const [isSubmitWaiting, setSubmitWaiting] = useState(false);

  const [formState, setFormState] = useState<ContactForm>(emptyForm);

  const [showLoaded, setShowLoaded] = useState(false);
  const isFormEmpty = Object.values(formState).every(
    (value) => value.length === 0,
  );
  const isFlipLocked = isFormFocused || !isFormEmpty;

  const validate = (s: ContactForm): Validity => ({
    name: checkNameInput(s.name) && printableUnicode(s.name),
    email: checkEmailInput(s.email) && printableUnicode(s.email),
    subject: printableUnicode(s.subject),
    message: printableUnicode(s.message),
  });

  const firstError = (v: Validity): FormError | undefined => {
    if (!v.name) return { field: "name", msg: "Name is invalid" };
    if (!v.email) return { field: "email", msg: "Email is invalid" };
    if (!v.subject) return { field: "subject", msg: "Subject is invalid" };
    if (!v.message) return { field: "message", msg: "Message is invalid" };
    return undefined;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const v = validate(formState);

    const ok = Object.values(v).every(Boolean);
    if (!ok) {
      setFormError(firstError(v));
      return;
    }

    setFormError(undefined);
    setSubmitWaiting(true);
    console.warn("SENDING MESSAGE");

    if (formRef.current !== null) {
      formRef.current.contact_number.value = (Math.random() * 100000) | 0;
    }

    emailjs
      .sendForm(
        "contact_service",
        "contact_form",
        formRef.current || "#contactForm",
      )
      .then(
        (res) => {
          console.log("SUCCESS!", res.status, res.text);
          setShowLoaded(true);
          setTimeout(() => setShowLoaded(false), 3000);
          setFormState(emptyForm);
        },
        (err) => {
          console.error("FAILED...", err);
          setFormError({ field: "message", msg: "Failed to send. Try again." });
        },
      )
      .finally(() => {
        setSubmitWaiting(false);
      });
  };

  const checkNameInput = (name: string): boolean => name.length > 0;

  const checkEmailInput = (email: string): boolean =>
    !!email.match(/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i);

  const printableUnicode = (str: string): boolean => {
    return Array.from(str).every((c) => {
      const code = c.codePointAt(0)!;
      return (
        code >= 0x20 && // space and above
        code !== 0x7f && // DEL
        !(code >= 0x00 && code <= 0x1f) // control chars
      );
    });
  };

  const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || "";
  emailjs.init(publicKey);

  const rotateCard = (rotationY: 0 | 180) => {
    flipAnimationRef.current?.kill();
    flipAnimationRef.current = gsap.to("#contact-wrapper", {
      rotationY,
      duration: animationControls.contact.flip.DURATION_S,
      ease: "power2.inOut",
      overwrite: "auto",
    });
  };

  useEffect(() => {
    isFlipLockedRef.current = isFlipLocked;
    if (isFlipLocked) {
      rotateCard(180);
      return;
    }

    rotateCard(isContactInViewRef.current ? 180 : 0);
  }, [isFlipLocked]);

  // *--------------------- GSAP --------------------------- //
  useEffect(() => {
    const ctx = gsap.context(() => {
      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;

      gsap.set("#contact-wrapper", {
        transformPerspective: 800,
        rotationY: prefersReducedMotion ? 180 : 0,
      });

      if (prefersReducedMotion) {
        isContactInViewRef.current = true;
        return;
      }

      contactTriggerRef.current = ScrollTrigger.create({
        trigger: "#contact-wrapper",
        start: "top 36%",
        onEnter: () => {
          isContactInViewRef.current = true;
          rotateCard(180);
        },
        onEnterBack: () => {
          isContactInViewRef.current = true;
          rotateCard(180);
        },
        onLeaveBack: () => {
          isContactInViewRef.current = false;
          if (!isFlipLockedRef.current) {
            rotateCard(0);
          }
        },
      });
    });

    // refresh in case images/layout shift after load
    requestAnimationFrame(() => ScrollTrigger.refresh());

    return () => {
      contactTriggerRef.current?.kill();
      contactTriggerRef.current = null;
      flipAnimationRef.current?.kill();
      flipAnimationRef.current = null;
      ctx.revert();
    };
  }, []);

  // *--------------------- Form Validity --------------------------- //

  useEffect(() => {
    setFormAwake(!!(formState.name && formState.email && formState.message));
  }, [formState]);

  const formInputFocusHandler = (event: React.FormEvent<HTMLInputElement>) => {
    event.currentTarget.scrollIntoView({ block: "start" });
  };

  return (
    <div>
      <div
        id="contact-wrapper"
        className={`contact-fade ${styles.formWrapper}`}
      >
        {isSubmitWaiting && (
          <>
            <Loader msg="sending" />
            <ScreenGuard />
          </>
        )}

        {showLoaded && <Loaded msg="message sent!" />}

        <div className={`${styles.face} ${styles.wrapperFront}`}>
          <form
            ref={formRef}
            id={"contactForm"}
            className={styles.form}
            onFocusCapture={() => setFormFocused(true)}
            onBlurCapture={(e) => {
              const nextFocused = e.relatedTarget as Node | null;
              if (!e.currentTarget.contains(nextFocused)) {
                setFormFocused(false);
              }
            }}
            onSubmit={handleSubmit}
          >
            <input type="hidden" name="contact_number" />

            {/* //* --------------------NAME-------------------- // */}
            <div className={styles.formRow}>
              <div className="flex">
                <label className={styles.formLabel}>Name</label>
                {formError && formError.field === "name" && (
                  <div className={styles.errorWrapper}>
                    <span className={styles.errorText}>{formError.msg}</span>
                  </div>
                )}
              </div>
              <input
                name="name"
                required
                type="text"
                maxLength={100}
                value={formState.name}
                className={styles.contactField}
                onChange={(e) =>
                  setFormState((prev) => ({ ...prev, name: e.target.value }))
                }
                onFocus={formInputFocusHandler}
              />
            </div>

            {/* //* --------------------EMAIL-------------------- // */}
            <div className={styles.formRow}>
              <div className="flex">
                <label className={styles.formLabel}>Email</label>
                {formError && formError.field === "email" && (
                  <div className={styles.errorWrapper}>
                    <span className={styles.errorText}>{formError.msg}</span>
                  </div>
                )}
              </div>
              <input
                name="email"
                required
                type="text"
                maxLength={100}
                value={formState.email}
                className={styles.contactField}
                onChange={(e) =>
                  setFormState((prev) => ({
                    ...prev,
                    email: e.target.value.trim(),
                  }))
                }
              />
            </div>

            {/* //* --------------------SUBJECT-------------------- // */}
            <div className={styles.formRow}>
              <div className="flex">
                <label className={styles.formLabel}>Subject</label>
                {formError && formError.field === "subject" && (
                  <div className={styles.errorWrapper}>
                    <span className={styles.errorText}>{formError.msg}</span>
                  </div>
                )}
              </div>
              <input
                name="subject"
                type="text"
                maxLength={100}
                value={formState.subject}
                placeholder="Optional"
                className={styles.contactField}
                onChange={(e) =>
                  setFormState((prev) => ({ ...prev, subject: e.target.value }))
                }
              />
            </div>

            {/* //* --------------------MESSAGE-------------------- // */}
            <div className={styles.formRow}>
              <div className="flex">
                <label className={styles.formLabel}>Message</label>
                {formError && formError.field === "message" && (
                  <div className={styles.errorWrapper}>
                    <span className={styles.errorText}>{formError.msg}</span>
                  </div>
                )}
              </div>
              <textarea
                required
                name="message"
                value={formState.message}
                maxLength={300}
                className={`${styles.contactField} ${styles.message}`}
                placeholder="300 character limit"
                onChange={(e) =>
                  setFormState((prev) => ({ ...prev, message: e.target.value }))
                }
              />
            </div>

            <div className={styles.formRow}>
              <input
                type="submit"
                value={"Submit"}
                disabled={isSubmitWaiting}
                className={`${styles.submit} ${isFormAwake && !isSubmitWaiting ? styles.valid : styles.invalid}`}
              />
            </div>
          </form>
        </div>

        <div className={`${styles.face} ${styles.wrapperBack}`}>
          <h1>@</h1>
        </div>
      </div>
      <aside>Powered by EmailJS</aside>
    </div>
  );
}
