import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import EventCard from "../EventCard/EventCard";
import "./EventsSection.css";

function EventsSection({ title, events, emptyMessage }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      className="events-section-container"
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{ duration: 0.6 }}
    >
      <h2 className="section-title">{title}</h2>

      {events.length === 0 ? (
        <p className="empty-message">{emptyMessage}</p>
      ) : (
        <div className="events-grid">
          {events
            .filter((event) => !event.is_hidden)
            .map(
              (
                event,
                index
              ) => (
                <motion.div
                  key={event.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={
                    isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }
                  }
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <EventCard
                    obj={event}
                    size={index === 0 ? "large" : "small"}
                  />
                </motion.div>
              )
            )}
        </div>
      )}
    </motion.div>
  );
}

export default EventsSection;
