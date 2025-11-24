import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import "./CallToAction.css";

function CallToAction({ links }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={ref}
      className="cta-section"
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{ duration: 0.6 }}
    >
      <div className="cta-card">
        <h2 className="cta-title">Готов развиваться в науке?</h2>
        <p className="cta-description">
          Присоединяйся к нашему сообществу и работай над реальными проектами вместе с
          единомышленниками
        </p>
        <div className="cta-buttons">
          <a
            href="https://vk.com/sno_ulstu"
            // href={links ? links.join : "#"}
            target="_blank"
            rel="noopener noreferrer"
            className="cta-btn primary"
          >
            Присоединиться
          </a>
          <a 
            // href={links ? links.learnMore : "#"}
            href="#" 
            className="cta-btn secondary">
            Узнать больше
          </a>
        </div>
      </div>
    </motion.div>
  );
}

export default CallToAction;