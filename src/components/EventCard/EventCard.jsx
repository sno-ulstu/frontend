import { useState, useRef } from 'react';
import { useParams } from 'react-router-dom';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { Calendar, Clock, MapPin, FileText, User, Users, Tag } from 'lucide-react';
import { getPhotoUrl, getRoleLabel } from '../../services/utils';
import Modal from '../Modal/Modal';
import './EventCard.css';

const springValues = {
    damping: 30,
    stiffness: 100,
    mass: 2
};

function EventCard({ obj, size }) {
    const ref = useRef(null);
    const [isModalOpen, setIsModalOpen] = useState((useParams().id && useParams().id == obj.id) || false);

    const x = useMotionValue(0);
    const y = useMotionValue(0);
    const rotateX = useSpring(useMotionValue(0), springValues);
    const rotateY = useSpring(useMotionValue(0), springValues);
    const scale = useSpring(1, springValues);
    const tooltipOpacity = useSpring(0);
    const [lastY, setLastY] = useState(0);

    const date = new Date(obj.date_time).toLocaleDateString('ru-RU');
    const time = new Date(obj.date_time).toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' });

    const photoFolder = "event";

    function handleMouse(e) {
        if (!ref.current) return;

        const rect = ref.current.getBoundingClientRect();
        const offsetX = e.clientX - rect.left - rect.width / 2;
        const offsetY = e.clientY - rect.top - rect.height / 2;

        const rotationX = (offsetY / (rect.height / 2)) * -6;
        const rotationY = (offsetX / (rect.width / 2)) * 6;

        rotateX.set(rotationX);
        rotateY.set(rotationY);

        x.set(e.clientX - rect.left);
        y.set(e.clientY - rect.top);

        const velocityY = offsetY - lastY;
        setLastY(offsetY);
    }

    function handleMouseEnter() {
        scale.set(size === 'large' ? 1.05 : 1.03);
        tooltipOpacity.set(1);
    }

    function handleMouseLeave() {
        tooltipOpacity.set(0);
        scale.set(1);
        rotateX.set(0);
        rotateY.set(0);
    }

    return (
      <>
        <div
          ref={ref}
          className={`event-card-container event-card-container-${size}`}
          onMouseMove={handleMouse}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
          <motion.div
            className={`event-card event-card-${size}`}
            style={{
              rotateX,
              rotateY,
              scale,
              transformStyle: "preserve-3d",
            }}
          >
            <div className={`event-image event-image-${size}`}>
              <img
                src={getPhotoUrl(obj.photo, photoFolder)}
                alt={obj.title}
                className="event-thumbnail"
              />

              <button
                className={`btn-event-expand btn-event-expand-${size}`}
                onClick={() => setIsModalOpen(true)}
                aria-label="Подробнее"
              />
            </div>

            {size === "large" && (
              <div className="event-content">
                <h3 className="event-title">{obj.title}</h3>
              </div>
            )}
          </motion.div>

          {/* Tooltip */}
          <motion.div
            className="event-tooltip"
            style={{
              x,
              y,
              opacity: tooltipOpacity,
            }}
          >
            Нажми для подробностей
          </motion.div>
        </div>

        <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
          <div className="event-detail-modal">
            <div className="event-modal-header">
              <img
                src={getPhotoUrl(obj.photo, photoFolder)}
                alt={obj.title}
                className="event-modal-image"
              />
              <h2 className="event-modal-title">{obj.title}</h2>
            </div>

            <div className="event-modal-meta">
              {obj.date_time && (
                <div className="event-modal-meta-item">
                  <span className="event-modal-icon">
                    <Calendar size={18} />
                  </span>
                  <span className="event-modal-label">Дата:</span>
                  <span className="event-modal-value">{date}</span>
                </div>
              )}

              {obj.date_time && (
                <div className="event-modal-meta-item">
                  <span className="event-modal-icon">
                    <Clock size={18} />
                  </span>
                  <span className="event-modal-label">Время:</span>
                  <span className="event-modal-value">{time}</span>
                </div>
              )}

              {obj.location && (
                <div className="event-modal-meta-item">
                  <span className="event-modal-icon">
                    <MapPin size={18} />
                  </span>
                  <span className="event-modal-label">Место:</span>
                  <span className="event-modal-value">{obj.location}</span>
                </div>
              )}
            </div>

            <div className="event-modal-section">
              <h3 className="modal-section-title">
                <FileText size={24} /> Описание
              </h3>
              <div className="event-modal-description">
                {obj.description.split("\n\n").map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </div>
            {obj.organizer && (
              <div className="event-modal-section">
                <h3 className="modal-section-title">
                  <User size={24} /> Организатор
                </h3>
                <div className="event-organizer">
                  {obj.organizer.photo && (
                    <img
                      src={getPhotoUrl(obj.organizer.photo, "manager")}
                      alt={obj.organizer.name}
                      className="organizer-photo"
                    />
                  )}
                  <div className="organizer-info">
                    <p className="organizer-name">{obj.organizer.name}</p>
                    <p className="organizer-position">
                      {getRoleLabel(obj.organizer.position)}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Участники */}
            {obj.managers && obj.managers.length > 0 && (
              <div className="event-modal-section">
                <h3 className="modal-section-title">
                  <Users size={24} /> Участники
                </h3>
                <div className="event-managers-grid">
                  {obj.managers.map((manager) => (
                    <div key={manager.id} className="manager-card">
                      {manager.photo && (
                        <img
                          src={getPhotoUrl(manager.photo, "manager")}
                          alt={manager.name}
                          className="manager-photo"
                        />
                      )}
                      <div className="manager-info">
                        <p className="manager-name">{manager.name}</p>
                        <p className="manager-position">
                          {getRoleLabel(manager.position)}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Теги */}
            {obj.tags && obj.tags.length > 0 && (
              <div className="event-modal-section">
                <h3 className="modal-section-title">
                  <Tag size={24} /> Теги
                </h3>
                <div className="event-tags">
                  {obj.tags.map((tag) => (
                    <span key={tag.id} className="event-tag">
                      {tag.text}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {obj.link && (
              <div className="event-modal-actions">
                <a
                  href={obj.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-event-link"
                >
                  Перейти на мероприятие
                </a>
              </div>
            )}
          </div>
        </Modal>
      </>
    );
}

export default EventCard;