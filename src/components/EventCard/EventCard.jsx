import { useState } from 'react';
import PropTypes from 'prop-types';
import Modal from '../Modal/Modal';
import './EventCard.css';

function EventCard({
    title,
    description,
    date,
    time,
    location,
    registrationLink,
    image,
    tags,
    isNew
}) {
    const [isModalOpen, setIsModalOpen] = useState(false);

    const shortDescription = description.length > 100
        ? `${description.substring(0, 100)}...`
        : description;


    return (
        <>
            <div className="event-card">
                {isNew && <span className="event-badge">Новое</span>}

                <div className="event-image">
                    <img
                        src={image || '/images/default-event.jpg'}
                        alt={title}
                        className="event-thumbnail"
                    />
                </div>

                <div className="event-content">
                    <h3 className="event-title">{title}</h3>

                    <div className="event-details">
                        {date && (
                            <div className="event-detail">
                                <span className="event-icon">🗓</span>
                                <span>{date}</span>
                            </div>
                        )}

                        {time && (
                            <div className="event-detail">
                                <span className="event-icon">🕟</span>
                                <span>{time}</span>
                            </div>
                        )}
                    </div>

                    <p className="event-description">
                        {shortDescription}
                    </p>

                    <div className="event-actions">
                        <button
                            className="btn-more"
                            onClick={() => setIsModalOpen(true)}
                        >
                            Подробнее
                        </button>
                    </div>

                    {tags && tags.length > 0 && (
                        <div className="event-tags">
                            {tags.slice(0, 2).map((tag, index) => (
                                <span key={index} className="event-tag">
                                    {tag}
                                </span>
                            ))}
                            {tags.length > 1 && (
                                <div className="event-tag-more-container">
                                    <span className="event-tag-more">+{tags.length - 2}</span>
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </div>

            <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
                <div className="event-detail-modal">
                    <div className="event-modal-header">
                        <img
                            src={image || '/images/default-event.jpg'}
                            alt={title}
                            className="event-modal-image"
                        />

                        <h2 className="event-modal-title">{title}</h2>
                    </div>

                    <div className="event-modal-meta">
                        {date && (
                            <div className="event-modal-meta-item">
                                <span className="event-modal-icon">🗓</span>
                                <span className="event-modal-label">Дата:</span>
                                <span className="event-modal-value">{date}</span>
                            </div>
                        )}

                        {time && (
                            <div className="event-modal-meta-item">
                                <span className="event-modal-icon">🕟</span>
                                <span className="event-modal-label">Время:</span>
                                <span className="event-modal-value">{time}</span>
                            </div>
                        )}

                        {location && (
                            <div className="event-modal-meta-item">
                                <span className="event-modal-icon">🚩</span>
                                <span className="event-modal-label">Место:</span>
                                <span className="event-modal-value">{location}</span>
                            </div>
                        )}
                    </div>

                    <div className="event-modal-section">
                        <h3 className="modal-section-title">Описание</h3>
                        <div className="event-modal-description">
                            {description.split('\n\n').map((paragraph, index) => (
                                <p key={index}>{paragraph}</p>
                            ))}
                        </div>
                    </div>

                    {registrationLink && (
                        <div className="event-modal-registration">
                            <a
                                href={registrationLink}
                                className="btn-register"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                Зарегистрироваться
                            </a>
                            <p className="registration-hint">
                                Для участия необходима предварительная регистрация
                            </p>
                        </div>
                    )}

                    {tags && tags.length > 0 && (
                        <div className="event-modal-tags">
                            {tags.map((tag, index) => (
                                <span key={index} className="event-modal-tag">
                                    {tag}
                                </span>
                            ))}
                        </div>
                    )}
                </div>
            </Modal>
        </>
    );
}

EventCard.propTypes = {
    title: PropTypes.string.isRequired,
    description: PropTypes.string.isRequired,
    date: PropTypes.string,
    time: PropTypes.string,
    location: PropTypes.string,
    registrationLink: PropTypes.string,
    image: PropTypes.string,
    tags: PropTypes.arrayOf(PropTypes.string),
    isNew: PropTypes.bool
};

EventCard.defaultProps = {
    tags: [],
    isNew: false
};

export default EventCard;
