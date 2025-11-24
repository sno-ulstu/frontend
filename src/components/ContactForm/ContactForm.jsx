import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import "./ContactForm.css";

function ContactForm() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [status, setStatus] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");
    
    // Здесь будет логика отправки на бэкенд
    setTimeout(() => {
      setStatus("success");
      setFormData({ name: "", email: "", message: "" });
      setTimeout(() => setStatus(""), 3000);
    }, 1000);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <motion.div
      ref={ref}
      className="contact-form-section"
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{ duration: 0.6 }}
    >
      <div className="contact-form-card">
        <h2 className="form-title">Хочешь предложить свой проект?</h2>
        <p className="form-description">
          Есть идея для мероприятия или проекта? Напиши нам, и мы обсудим возможности
          реализации!
        </p>

        <form onSubmit={handleSubmit} className="contact-form">
          <div className="form-group">
            <label htmlFor="name">Имя</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Как к вам обращаться?"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="your.email@example.com"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="message">Сообщение</label>
            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Расскажите о своей идее..."
              rows="5"
              required
            />
          </div>

          <button
            type="submit"
            className={`submit-btn ${status}`}
            disabled={status === "sending"}
          >
            {status === "sending"
              ? "Отправка..."
              : status === "success"
              ? "✓ Отправлено!"
              : "Отправить"}
          </button>
        </form>
      </div>
    </motion.div>
  );
}

export default ContactForm;