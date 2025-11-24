import { useState } from "react";
import { Link } from "react-router-dom";
import { Mail, MessageCircle, Send, Target, Users, CircleUserRound } from 'lucide-react';
import { getPhotoUrl } from "../../services/utils";
import Modal from "../Modal/Modal";
import telegramIcon from "../../assets/tg.svg";
import vkIcon from "../../assets/vk.svg";
import "./MemberCard.css";

function MemberCard({ obj, isTopMember }) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const photoFolder = "manager";

  return (
    <>
      <div className={`member-card ${isTopMember ? "top-member" : ""}`}>
        <div className="member-card-inner">
          <div className="member-main-info">
            <div className="member-photo-container">
              <img
                src={getPhotoUrl(obj.photo, photoFolder)}
                alt={obj.name}
                className="member-photo"
              />
              {isTopMember && <div className="top-badge">⭐ Топ участник</div>}
              <button
                className="btn-member-toggle"
                onClick={() => setIsModalOpen(true)}
                aria-label="Подробнее"
              >
                <CircleUserRound size={18} />
                {/* <span className="toggle-icon">👤</span> */}
              </button>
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
                    <Send size={18} />
                    {/* <img
                      src={telegramIcon}
                      alt="Telegram"
                      className="contact-icon"
                    /> */}
                  </a>
                )}
                {obj.vk && (
                  <a
                    href={`https://vk.com/${obj.vk}`}
                    className="contact-link"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <MessageCircle size={18} />
                    {/* <img src={vkIcon} alt="VK" className="contact-icon" /> */}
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
                src={getPhotoUrl(obj.photo, photoFolder)}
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
                    <span className="modal-contact-icon">
                      <Mail size={20} />
                    </span>
                    <span className="modal-contact-label">Email:</span>
                    {/* <span className="modal-contact-icon">✉️</span> */}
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
                    <span className="modal-contact-icon">
                      <Send size={20} />
                    </span>
                    <span className="modal-contact-label">Telegram:</span>
                    {/* <span className="modal-contact-icon">📱</span> */}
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
                    <span className="modal-contact-icon">
                      <MessageCircle size={20} />
                    </span>
                    <span className="modal-contact-label">VK:</span>
                    {/* <span className="modal-contact-icon">💬</span> */}
                    <span className="modal-contact-value">@{obj.vk}</span>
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
              <div className="member-modal-events-grid">
                {obj.director_projects.map((event) => (
                  <Link
                    key={event.id}
                    to={`/events/${event.id}`}
                    className="modal-event-card"
                  >
                    <div className="modal-event-icon">
                      <Target size={24} />
                    </div>
                    {/* <div className="modal-event-icon">🎯</div> */}
                    <div className="modal-event-info">
                      <h5 className="modal-event-title">{event.title}</h5>
                      <span className="modal-event-date">{event.date}</span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {obj.manager_projects && obj.manager_projects.length > 0 && (
            <div className="member-modal-section">
              <h4 className="modal-section-title">Участие в мероприятиях</h4>
              <div className="member-modal-events-grid">
                {obj.manager_projects.map((event) => (
                  <Link
                    key={event.id}
                    to={`/events/${event.id}`}
                    className="modal-event-card"
                  >
                    <div className="modal-event-icon">🤝</div>
                    <div className="modal-event-info">
                      <h5 className="modal-event-title">{event.title}</h5>
                      <span className="modal-event-date">{event.date}</span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </Modal>
    </>
  );
}

export default MemberCard;