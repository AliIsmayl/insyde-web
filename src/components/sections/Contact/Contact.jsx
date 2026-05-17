import { useEffect, useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { useFormik } from "formik";
import * as Yup from "yup";
import ReCAPTCHA from "react-google-recaptcha";
import { AiOutlineLoading3Quarters } from "react-icons/ai";
import "./Contact.scss";

const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const RECAPTCHA_SITE_KEY = import.meta.env.VITE_RECAPTCHA_SITE_KEY;

const validationSchema = Yup.object({
  name: Yup.string().min(2, "Ad ən az 2 simvol olmalıdır").required("Ad tələb olunur"),
  email: Yup.string().email("Düzgün e-mail ünvanı daxil edin").required("E-mail tələb olunur"),
  message: Yup.string().min(10, "Mesaj ən az 10 simvol olmalıdır").required("Mesaj tələb olunur"),
});

function SuccessModal({ visible }) {
  return (
    <div className={`contact-modal${visible ? " contact-modal--visible" : ""}`}>
      <div className="contact-modal__box">
        <div className="contact-modal__icon">
          <svg viewBox="0 0 52 52" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle className="contact-modal__circle" cx="26" cy="26" r="24" stroke="#ffc200" strokeWidth="2" />
            <path className="contact-modal__check" d="M14 26l9 9 15-17" stroke="#ffc200" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <p className="contact-modal__title">Mesaj göndərildi!</p>
        <p className="contact-modal__text">Ən qısa zamanda sizinlə əlaqə saxlayacağıq.</p>
      </div>
    </div>
  );
}

function Contact() {
  const [showModal, setShowModal] = useState(false);
  const [captchaToken, setCaptchaToken] = useState("");
  const recaptchaRef = useRef(null);
  const captchaWrapperRef = useRef(null);

  useEffect(() => {
    emailjs.init({
      publicKey: EMAILJS_PUBLIC_KEY,
      blockHeadless: true,
      limitRate: { id: "contact-form", throttle: 60000 },
      blockList: { list: ["spam@test.com"], watchVariable: "from_email" },
    });
  }, []);

  useEffect(() => {
    const scaleRecaptcha = () => {
      const wrapper = captchaWrapperRef.current;
      if (!wrapper) return;
      const available = wrapper.offsetWidth;
      const captchaWidth = 304;
      const scale = available < captchaWidth ? available / captchaWidth : 1;
      wrapper.style.transform = `scale(${scale})`;
      wrapper.style.transformOrigin = "left top";
      wrapper.style.height = scale < 1 ? `${78 * scale}px` : "";
    };
    scaleRecaptcha();
    window.addEventListener("resize", scaleRecaptcha);
    return () => window.removeEventListener("resize", scaleRecaptcha);
  }, []);

  const formik = useFormik({
    initialValues: { name: "", email: "", message: "" },
    validationSchema,
    onSubmit: async (values, { setSubmitting, resetForm, setFieldError }) => {
      if (!captchaToken) {
        setFieldError("message", "Captcha təsdiqi lazımdır");
        setSubmitting(false);
        return;
      }
      try {
        await emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, {
          from_name: values.name,
          from_email: values.email,
          message: values.message,
          "g-recaptcha-response": captchaToken,
        });
        resetForm();
        setCaptchaToken("");
        recaptchaRef.current?.reset();
        setShowModal(true);
        setTimeout(() => setShowModal(false), 3000);
      } catch (error) {
        console.error("Xəta:", error);
      } finally {
        setSubmitting(false);
      }
    },
  });

  return (
    <>
      <SuccessModal visible={showModal} />
      <section className="contact-section">
        <div className="contact-section__inner">
          <div className="contact-section__card">
            <div className="contact-section__content">
              <h2 className="contact-section__title">Sualınız var?</h2>
              <p className="contact-section__text">
                Bizimlə əlaqə saxlamaq istəyirsinizsə, aşağıdakı formu doldurun.
              </p>
            </div>

            <form id="contact-form" className="contact-section__form" onSubmit={formik.handleSubmit}>
              <div className="contact-section__row">
                <div className="contact-section__field">
                  <label className="contact-section__label">Ad Soyad</label>
                  <input
                    type="text"
                    name="name"
                    placeholder="Adınız"
                    className={`contact-section__input${formik.touched.name && formik.errors.name ? " contact-section__input--error" : ""}`}
                    value={formik.values.name}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    disabled={formik.isSubmitting}
                  />
                  {formik.touched.name && formik.errors.name && (
                    <span className="contact-section__error">{formik.errors.name}</span>
                  )}
                </div>
                <div className="contact-section__field">
                  <label className="contact-section__label">E-mail</label>
                  <input
                    type="email"
                    name="email"
                    placeholder="E-mail ünvanı"
                    className={`contact-section__input${formik.touched.email && formik.errors.email ? " contact-section__input--error" : ""}`}
                    value={formik.values.email}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    disabled={formik.isSubmitting}
                  />
                  {formik.touched.email && formik.errors.email && (
                    <span className="contact-section__error">{formik.errors.email}</span>
                  )}
                </div>
              </div>

              <div className="contact-section__field">
                <label className="contact-section__label">Mesaj</label>
                <textarea
                  name="message"
                  placeholder="Mesajınız..."
                  className={`contact-section__input contact-section__textarea${formik.touched.message && formik.errors.message ? " contact-section__input--error" : ""}`}
                  rows="4"
                  value={formik.values.message}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  disabled={formik.isSubmitting}
                />
                {formik.touched.message && formik.errors.message && (
                  <span className="contact-section__error">{formik.errors.message}</span>
                )}
              </div>

              <div className="contact-section__field">
                <div ref={captchaWrapperRef} className="contact-section__captcha-wrapper">
                  <ReCAPTCHA
                    ref={recaptchaRef}
                    sitekey={RECAPTCHA_SITE_KEY}
                    theme="dark"
                    hl="az"
                    onChange={(token) => setCaptchaToken(token || "")}
                  />
                </div>
              </div>

              <button
                type="submit"
                className="contact-section__btn"
                disabled={formik.isSubmitting || !captchaToken}
              >
                {formik.isSubmitting ? (
                  <><AiOutlineLoading3Quarters className="spin" size={13} /> Göndərilir...</>
                ) : (
                  "Göndər"
                )}
              </button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}

export default Contact;
