import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import "./Activities.css";

function Activities({ activities }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [currentIndex, setCurrentIndex] = useState(0);

  activities = [
    {
      title: "Научно-исследовательская работа",
      description:
        "Проведение исследований, работа над научными статьями и участие в конференциях",
      icon: "🔬",
    },
    {
      title: "Проектная деятельность",
      description:
        "Разработка реальных проектов, стартапов и инновационных решений",
      icon: "💡",
    },
    {
      title: "Конференции и семинары",
      description:
        "Организация и участие в научных мероприятиях различного уровня",
      icon: "🎓",
    },
    {
      title: "Публикации",
      description:
        "Подготовка и публикация статей в научных журналах и сборниках",
      icon: "📚",
    },
  ];

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % activities.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + activities.length) % activities.length);
  };

  return (
    <motion.div
      ref={ref}
      className="activities-section"
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{ duration: 0.6 }}
    >
      <h2 className="section-title">Чем мы занимаемся</h2>

      <div className="activities-carousel">
        <button className="carousel-btn prev" onClick={prevSlide}>
          <FaChevronLeft />
        </button>

        <div className="carousel-container">
          <div
            className="carousel-track"
            style={{
              transform: `translateX(-${currentIndex * 100}%)`,
            }}
          >
            {activities.map((activity, index) => (
              <div key={index} className="activity-card">
                <div className="activity-icon">{activity.icon}</div>
                <h3 className="activity-title">{activity.title}</h3>
                <p className="activity-description">{activity.description}</p>
              </div>
            ))}
          </div>
        </div>

        <button className="carousel-btn next" onClick={nextSlide}>
          <FaChevronRight />
        </button>
      </div>

      <div className="carousel-dots">
        {activities.map((_, index) => (
          <button
            key={index}
            className={`dot ${index === currentIndex ? "active" : ""}`}
            onClick={() => setCurrentIndex(index)}
          />
        ))}
      </div>
    </motion.div>
  );
}

export default Activities;