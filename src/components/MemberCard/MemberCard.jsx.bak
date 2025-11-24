import { useState } from "react";
import { Link } from "react-router-dom";
import { API_URL } from "../../config/api";
import Modal from "../Modal/Modal";
import "./MemberCard.css";
import telegramIcon from "../../assets/tg.svg";
import vkIcon from "../../assets/vk.svg";

function MemberCard({ obj }) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const getPhotoUrl = (photoSrc) => {
    if (!photoSrc) return "/images/default-avatar.jpg";

    if (photoSrc.startsWith("http") || photoSrc.startsWith("data:")) {
      return photoSrc;
    }

    return `${API_URL}/uploads/manager/${photoSrc}`;
  };

  return (
    <>
      <div className="member-card">
        <div className="member-card-inner">
          <div className="member-main-info">
            <div className="member-photo-container">
              <img
                src={getPhotoUrl(obj.photo)}
                alt={obj.name}
                className="member-photo"
              />
              <button
                className="btn-member-toggle"
                onClick={() => setIsModalOpen(true)}
                aria-label=""
              ></button>
            </div>

            <div className="member-basic-details">
              <h3 className="member-name">{obj.name}</h3>
              {obj.position && (
                <p className="member-position">{obj.position}</p>
              )}
              <div className="member-contacts">
                {obj.tg && (
                  <a
                    href={`https://t.me/${obj.tg}`}
                    className="contact-link"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <img
                      src={telegramIcon}
                      alt="Telegram"
                      className="contact-icon"
                    />
                  </a>
                )}
                {obj.vk && (
                  <a
                    href={`https://vk.com/${obj.vk}`}
                    className="contact-link"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <img src={vkIcon} alt="VK" className="contact-icon" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
        <div className="member-detail-modal">
          <div className="member-modal-header">
            <div className="member-modal-photo-container">
              <img
                src={getPhotoUrl(obj.photo)}
                alt={obj.name}
                className="member-modal-photo"
              />
            </div>

            <div className="member-modal-title">
              <h2>{obj.name}</h2>
              {obj.position && (
                <h3 className="member-modal-position">{obj.position}</h3>
              )}
            </div>
          </div>

          {obj.about && (
            <div className="member-modal-section">
              <h4 className="modal-section-title">О себе</h4>
              <p className="member-modal-about">{obj.about}</p>
            </div>
          )}

          {(obj.vk || obj.tg || obj.email) && (
            <div className="member-modal-section">
              <h4 className="modal-section-title">Контакты</h4>
              <div className="member-modal-contacts">
                {obj.email && (
                  <a
                    href={`mailto:${obj.email}`}
                    className="modal-contact-item"
                  >
                    <span className="modal-contact-icon">✉️</span>
                    <span className="modal-contact-value">{obj.email}</span>
                  </a>
                )}
                {obj.tg && (
                  <a
                    href={`https://t.me/${obj.tg}`}
                    className="modal-contact-item"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span className="modal-contact-icon">📱</span>
                    <span className="modal-contact-value">@{obj.tg}</span>
                  </a>
                )}
                {obj.vk && (
                  <a
                    href={`https://vk.com/${obj.vk}`}
                    className="modal-contact-item"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span className="modal-contact-icon">💬</span>
                    <span className="modal-contact-value">VK</span>
                  </a>
                )}
              </div>
            </div>
          )}

          {obj.director_projects && obj.director_projects.length > 0 && (
            <div className="member-modal-section">
              <h4 className="modal-section-title">
                Организованные мероприятия
              </h4>
              <ul className="member-modal-events-list">
                {obj.director_projects.map((event) => {
                  return (
                    <li key={event.id} className="member-modal-event-item">
                      <Link
                        to={`/events/${event.id}`}
                        className="modal-event-link"
                      >
                        {event.title}
                      </Link>
                      <span className="modal-event-date">{event.date}</span>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}
        </div>
      </Modal>
    </>
  );
}

export default MemberCard;
