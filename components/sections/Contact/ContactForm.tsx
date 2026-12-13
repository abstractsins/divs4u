"use client";

import styles from "./ContactForm.module.css";

import { useState, useEffect, useRef } from "react";
import Loader from "@/components/ui/Loader";

import emailjs from "@emailjs/browser";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import ScreenGuard from "@/components/ui/ScreenGuard";
import Loaded from "@/components/ui/Loaded";
import { animationControls, Sections } from "@/constants";
import { getScrollBehavior } from "@/utils/sectionNavigation";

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
  const flipTargetRef = useRef<0 | 180 | null>(null);
  const contactTriggerRef = useRef<ScrollTrigger | null>(null);
  const isContactInViewRef = useRef(false);
  const isTabPressedRef = useRef(false);
  const focusScrollFrameRef = useRef<number | null>(null);

  const [formError, setFormError] = useState<FormError | undefined>();
  const [isFormFocused, setFormFocused] = useState(false);

  const [isSubmitWaiting, setSubmitWaiting] = useState(false);

  const [formState, setFormState] = useState<ContactForm>(emptyForm);

  const [showLoaded, setShowLoaded] = useState(false);
  const isFormAwake = !!(formState.name && formState.email && formState.message);
  const isSubmitDisabled = !isFormAwake || isSubmitWaiting;
  const isFormEmpty = Object.values(formState).every(
    (value) => value.length === 0,
  );
  const isFlipLocked = isFormFocused || !isFormEmpty;

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Tab") isTabPressedRef.current = true;
    };
    const handleKeyUp = (event: KeyboardEvent) => {
      if (event.key === "Tab") isTabPressedRef.current = false;
    };
    const clearTabPressed = () => {
      isTabPressedRef.current = false;
    };

    window.addEventListener("keydown", handleKeyDown, true);
    window.addEventListener("keyup", handleKeyUp, true);
    window.addEventListener("blur", clearTabPressed);

    return () => {
      window.removeEventListener("keydown", handleKeyDown, true);
      window.removeEventListener("keyup", handleKeyUp, true);
      window.removeEventListener("blur", clearTabPressed);
      if (focusScrollFrameRef.current !== null) {
        cancelAnimationFrame(focusScrollFrameRef.current);
      }
    };
  }, []);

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
    if (isSubmitDisabled) return;

    const submittedForm = {
      ...formState,
      name: formState.name.replace(/ {2,}/g, " "),
      subject: formState.subject.replace(/ {2,}/g, " "),
    };
    setFormState(submittedForm);

    const form = formRef.current;
    if (form) {
      const nameField = form.elements.namedItem("name");
      const subjectField = form.elements.namedItem("subject");
      if (nameField instanceof HTMLInputElement) {
        nameField.value = submittedForm.name;
      }
      if (subjectField instanceof HTMLInputElement) {
        subjectField.value = submittedForm.subject;
      }
    }

    const v = validate(submittedForm);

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
    if (
      flipAnimationRef.current &&
      flipAnimationRef.current.progress() < 1 &&
      flipTargetRef.current === rotationY
    ) {
      return;
    }

    flipAnimationRef.current?.kill();
    flipTargetRef.current = rotationY;
    flipAnimationRef.current = gsap.to("#contact-wrapper", {
      rotationY,
      duration: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? 0
        : animationControls.contact.flip.DURATION_S,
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
      flipTargetRef.current = null;
      ctx.revert();
    };
  }, []);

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
            noValidate={isSubmitDisabled}
            onFocusCapture={(event) => {
              setFormFocused(true);
              if (focusScrollFrameRef.current !== null) {
                cancelAnimationFrame(focusScrollFrameRef.current);
                focusScrollFrameRef.current = null;
              }
              if (!isTabPressedRef.current) return;

              const section = event.currentTarget.closest(
                `section#${Sections.Contact}`,
              );
              if (!section) {
                console.error("Contact section was not found.");
                return;
              }
              const focusTarget = event.target;
              focusScrollFrameRef.current = requestAnimationFrame(() => {
                focusScrollFrameRef.current = null;
                if (
                  !(focusTarget instanceof HTMLElement) ||
                  document.activeElement !== focusTarget
                ) {
                  return;
                }

                const sectionTop = section.getBoundingClientRect().top;
                const focusRect = focusTarget.getBoundingClientRect();
                const offset =
                  parseFloat(getComputedStyle(section).scrollMarginTop) || 0;
                const focusBottomWhenAligned =
                  focusRect.bottom - sectionTop + offset;
                const focusTopWhenAligned = focusRect.top - sectionTop + offset;
                const focusGap = 8;

                if (
                  focusBottomWhenAligned <= window.innerHeight - focusGap &&
                  focusTopWhenAligned >= offset
                ) {
                  section.scrollIntoView({
                    behavior: getScrollBehavior(),
                    block: "start",
                  });
                } else {
                  const top =
                    focusTopWhenAligned < offset ||
                    focusRect.height > window.innerHeight - offset - focusGap
                      ? window.scrollY + focusRect.top - offset - focusGap
                      : window.scrollY +
                        focusRect.bottom -
                        window.innerHeight +
                        focusGap;
                  window.scrollTo({ top, behavior: getScrollBehavior() });
                }
              });
            }}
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
              <div className={styles.formLabelRow}>
                <label htmlFor="contact-name" className={styles.formLabel}>
                  Name
                </label>
                {formError && formError.field === "name" && (
                  <div
                    id="contact-name-error"
                    role="alert"
                    className={styles.errorWrapper}
                  >
                    <span className={styles.errorText}>{formError.msg}</span>
                  </div>
                )}
              </div>
              <input
                id="contact-name"
                name="name"
                aria-invalid={formError?.field === "name" || undefined}
                aria-describedby={
                  formError?.field === "name" ? "contact-name-error" : undefined
                }
                required
                type="text"
                maxLength={100}
                value={formState.name}
                className={styles.contactField}
                onChange={(e) =>
                  setFormState((prev) => ({
                    ...prev,
                    name: e.target.value.trimStart(),
                  }))
                }
              />
            </div>

            {/* //* --------------------EMAIL-------------------- // */}
            <div className={styles.formRow}>
              <div className={styles.formLabelRow}>
                <label htmlFor="contact-email" className={styles.formLabel}>
                  Email
                </label>
                {formError && formError.field === "email" && (
                  <div
                    id="contact-email-error"
                    role="alert"
                    className={styles.errorWrapper}
                  >
                    <span className={styles.errorText}>{formError.msg}</span>
                  </div>
                )}
              </div>
              <input
                id="contact-email"
                name="email"
                aria-invalid={formError?.field === "email" || undefined}
                aria-describedby={
                  formError?.field === "email"
                    ? "contact-email-error"
                    : undefined
                }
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
              <div className={styles.formLabelRow}>
                <label htmlFor="contact-subject" className={styles.formLabel}>
                  Subject
                </label>
                {formError && formError.field === "subject" && (
                  <div
                    id="contact-subject-error"
                    role="alert"
                    className={styles.errorWrapper}
                  >
                    <span className={styles.errorText}>{formError.msg}</span>
                  </div>
                )}
              </div>
              <input
                id="contact-subject"
                name="subject"
                aria-invalid={formError?.field === "subject" || undefined}
                aria-describedby={
                  formError?.field === "subject"
                    ? "contact-subject-error"
                    : undefined
                }
                type="text"
                maxLength={100}
                value={formState.subject}
                placeholder="Optional"
                className={styles.contactField}
                onChange={(e) =>
                  setFormState((prev) => ({
                    ...prev,
                    subject: e.target.value.trimStart(),
                  }))
                }
              />
            </div>

            {/* //* --------------------MESSAGE-------------------- // */}
            <div className={styles.formRow}>
              <div className={styles.formLabelRow}>
                <label htmlFor="contact-message" className={styles.formLabel}>
                  Message
                </label>
                {formError && formError.field === "message" && (
                  <div
                    id="contact-message-error"
                    role="alert"
                    className={styles.errorWrapper}
                  >
                    <span className={styles.errorText}>{formError.msg}</span>
                  </div>
                )}
              </div>
              <textarea
                id="contact-message"
                aria-invalid={formError?.field === "message" || undefined}
                aria-describedby={
                  formError?.field === "message"
                    ? "contact-message-error"
                    : undefined
                }
                required
                name="message"
                value={formState.message}
                maxLength={300}
                className={`${styles.contactField} ${styles.message}`}
                placeholder="300 character limit"
                onChange={(e) =>
                  setFormState((prev) => ({
                    ...prev,
                    message: e.target.value.trimStart(),
                  }))
                }
              />
            </div>

            <div className={styles.formRow}>
              <input
                type="submit"
                value={"Submit"}
                aria-disabled={isSubmitDisabled}
                className={`${styles.submit} ${isSubmitDisabled ? styles.invalid : styles.valid}`}
              />
            </div>
          </form>
        </div>

        <div className={`${styles.face} ${styles.wrapperBack}`}>
          <div className={styles.atSymbol} aria-hidden="true">
            @
          </div>
        </div>
      </div>
      <aside>Powered by EmailJS</aside>
    </div>
  );
}
