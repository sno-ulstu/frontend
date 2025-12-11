import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { getPhotoUrl } from "../../services/utils";
import "./WhoShouldJoin.css";

function WhoShouldJoin({ targetAudience }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  // targetAudience = [
  //   {
  //     title: "Начинающим исследователям",
  //     description: "Тем, кто хочет попробовать себя в науке и получить первый опыт",
  //     icon: "🔍",
  //   },
  //   {
  //     title: "Амбициозным студентам",
  //     description: "Тем, кто стремится к публикациям и участию в конференциях",
  //     icon: "🎯",
  //   },
  //   {
  //     title: "Энтузиастам проектов",
  //     description: "Тем, кто хочет создавать реальные продукты и стартапы",
  //     icon: "🚀",
  //   },
  //   {
  //     title: "Ищущим единомышленников",
  //     description: "Тем, кто хочет найти команду для совместной работы",
  //     icon: "🤝",
  //   },
  // ];

  return (
    <motion.div
      ref={ref}
      className="who-section"
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{ duration: 0.6 }}
    >
      <h2 className="section-title">Кому это подойдет</h2>
      <div className="who-grid">
        {targetAudience.map((item, index) => (
          <motion.div
            key={index}
            className="who-card"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
          >
            <div className="who-icon">
              {item.photo ? (
                <img
                  src={getPhotoUrl(item.photo, "audience")}
                  alt={item.title}
                />
              ) : (
                <span>❓</span>
              )}
              </div>
            <h3 className="who-title">{item.title}</h3>
            <p className="who-description">{item.description}</p>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}

export default WhoShouldJoin;