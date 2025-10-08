import { useState } from 'react';
import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';
import Modal from '../Modal/Modal';
import './MemberCard.css';

function MemberCard({
  name,
  position,
  photo,
  contacts,
  about,
  organizedEvents
}) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <div className="member-card">
        <div className="member-card-inner">
          <div className="member-main-info">
            <div className="member-photo-container">
              <img
                src={photo || '/images/default-avatar.jpg'}
                alt={name}
                className="member-photo"
              />
            </div>

            <div className="member-basic-details">
              <h3 className="member-name">{name}</h3>
              {position && <p className="member-position">{position}</p>}
              
              <button
                className="btn-member-toggle"
                onClick={() => setIsModalOpen(true)}
              >
                Подробнее
              </button>
            </div>
          </div>
        </div>
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
        <div className="member-detail-modal">
          <div className="member-modal-header">
            <div className="member-modal-photo-container">
              <img
                src={photo || '/images/default-avatar.jpg'}
                alt={name}
                className="member-modal-photo"
              />
            </div>
            
            <div className="member-modal-title">
              <h2>{name}</h2>
              {position && <h3 className="member-modal-position">{position}</h3>}
            </div>
          </div>
          
          {about && (
            <div className="member-modal-section">
              <h4 className="modal-section-title">О себе</h4>
              <p className="member-modal-about">{about}</p>
            </div>
          )}
          
          {contacts && Object.keys(contacts).length > 0 && (
            <div className="member-modal-section">
              <h4 className="modal-section-title">Контакты</h4>
              <div className="member-modal-contacts">
                {contacts.email && (
                  <a href={`mailto:${contacts.email}`} className="modal-contact-item">
                    <span className="modal-contact-icon">✉️</span>
                    <span className="modal-contact-value">{contacts.email}</span>
                  </a>
                )}
                {contacts.telegram && (
                  <a href={`https://t.me/${contacts.telegram}`} className="modal-contact-item" target="_blank" rel="noopener noreferrer">
                    <span className="modal-contact-icon">📱</span>
                    <span className="modal-contact-value">@{contacts.telegram}</span>
                  </a>
                )}
                {contacts.vk && (
                  <a href={contacts.vk} className="modal-contact-item" target="_blank" rel="noopener noreferrer">
                    <span className="modal-contact-icon">💬</span>
                    <span className="modal-contact-value">VK</span>
                  </a>
                )}
              </div>
            </div>
          )}
          
          {organizedEvents && organizedEvents.length > 0 && (
            <div className="member-modal-section">
              <h4 className="modal-section-title">Организованные мероприятия</h4>
              <ul className="member-modal-events-list">
                {organizedEvents.map((event, index) => (
                  <li key={index} className="member-modal-event-item">
                    <Link to={`/events/${event.id}`} className="modal-event-link">
                      {event.title}
                    </Link>
                    <span className="modal-event-date">{event.date}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </Modal>
    </>
  );
}

MemberCard.propTypes = {
  name: PropTypes.string.isRequired,
  position: PropTypes.string,
  photo: PropTypes.string,
  contacts: PropTypes.shape({
    email: PropTypes.string,
    telegram: PropTypes.string,
    vk: PropTypes.string,
  }),
  about: PropTypes.string,
  organizedEvents: PropTypes.arrayOf(PropTypes.shape({
    id: PropTypes.string.isRequired,
    title: PropTypes.string.isRequired,
    date: PropTypes.string
  }))
};

MemberCard.defaultProps = {
  contacts: {},
  organizedEvents: []
};

export default MemberCard;