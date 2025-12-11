import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { useSwipeable } from "react-swipeable";
import { getPhotoUrl } from "../../services/utils";
import "./Activities.css";

function Activities({ activities }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % activities.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + activities.length) % activities.length);
  };

  const swipeHandlers = useSwipeable({
    onSwipedLeft: () => nextSlide(),
    onSwipedRight: () => prevSlide(),
    preventDefaultTouchmoveEvent: true,
    trackMouse: true,
  });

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

        <div {...swipeHandlers} className="carousel-container">
          <div
            className="carousel-track"
            style={{
              transform: `translateX(-${currentIndex * 100}%)`,
            }}
          >
            {activities.map((activity, index) => (
              <div key={index} className="activity-card">
                <div className="activity-icon">
                  {activity.photo ? (
                    <img
                      src={getPhotoUrl(activity.photo, "activitie")}
                      alt={activity.title}
                    />
                  ) : (
                    <span>❓</span>
                  )}
                  </div>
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
