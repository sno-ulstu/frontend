import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { API_URL } from '../../config/api';
import Modal from '../Modal/Modal';
import './EventCard.css';

function EventCard({
    obj,
    size
}) {
    console.log(useParams().id)
    const [isModalOpen, setIsModalOpen] = useState((useParams().id && useParams().id == obj.id) || false)

    const getShortDescription = () => {
        if (!description) return '';

        const limit = size === 'large' ? 200 : 100;
        return description.length > limit
            ? `${description.substring(0, limit)}...`
            : description;
    };
    const date = new Date(obj.date_time).toLocaleDateString('ru-RU')
    const time = new Date(obj.date_time).toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' })

    const getPhotoUrl = (photoSrc) => {
        if (!photoSrc) return '/images/default-avatar.jpg';

        if (photoSrc.startsWith('http') || photoSrc.startsWith('data:')) {
            return photoSrc;
        }

        return `${API_URL}/uploads/project/${photoSrc}`;
    };

    return (
        <>
            <div className={`event-card event-card-${size}`}>

                {/* TODO: badge for new events */}
                {/* {isNew && <span className="event-badge">Новое</span>} */}

                <div className={`event-image event-image-${size}`}>
                    <img
                        src={getPhotoUrl(obj.photo)}
                        alt={obj.title}
                        className="event-thumbnail"
                    />

                    {size === 'small' && (<button
                        className={`btn-event-expand btn-event-expand-small`}
                        onClick={() => setIsModalOpen(true)}
                        aria-label="Подробнее"
                    >
                    </button>)}
                </div>

                {size === 'large' && (<div className="event-content">
                    <h3 className="event-title">{obj.title}</h3>
                    <button
                        className={`btn-event-expand btn-event-expand-large`}
                        onClick={() => setIsModalOpen(true)}
                        aria-label="Подробнее"
                    >
                    </button>
                </div>)}
            </div>

            <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
                <div className="event-detail-modal">
                    <div className="event-modal-header">
                        <img
                            src={getPhotoUrl(obj.photo)}
                            alt={obj.title}
                            className="event-modal-image"
                        />

                        <h2 className="event-modal-title">{obj.title}</h2>
                    </div>

                    <div className="event-modal-meta">
                        {obj.date_time && (
                            <div className="event-modal-meta-item">
                                <span className="event-modal-icon">🗓</span>
                                <span className="event-modal-label">Дата:</span>
                                <span className="event-modal-value">{date}</span>
                            </div>
                        )}

                        {obj.date_time && (
                            <div className="event-modal-meta-item">
                                <span className="event-modal-icon">🕟</span>
                                <span className="event-modal-label">Время:</span>
                                <span className="event-modal-value">{time}</span>
                            </div>
                        )}

                        {obj.location && (
                            <div className="event-modal-meta-item">
                                <span className="event-modal-icon">🚩</span>
                                <span className="event-modal-label">Место:</span>
                                <span className="event-modal-value">{obj.location}</span>
                            </div>
                        )}
                    </div>

                    <div className="event-modal-section">
                        <h3 className="modal-section-title">Описание</h3>
                        <div className="event-modal-description">
                            {obj.description.split('\n\n').map((paragraph, index) => (
                                <p key={index}>{paragraph}</p>
                            ))}
                        </div>
                    </div>

                    {/* TODO: registration link in backend */}
                    {/* {obj.registrationLink && ( */}
                    {/*     <div className="event-modal-registration"> */}
                    {/*         <a */}
                    {/*             href={registrationLink} */}
                    {/*             className="btn-register" */}
                    {/*             target="_blank" */}
                    {/*             rel="noopener noreferrer" */}
                    {/*         > */}
                    {/*             Зарегистрироваться */}
                    {/*         </a> */}
                    {/*         <p className="registration-hint"> */}
                    {/*             Для участия необходима предварительная регистрация */}
                    {/*         </p> */}
                    {/*     </div> */}
                    {/* )} */}

                    {/* TODO: tags in backend */}
                    {/* {obj.tags && obj.tags.length > 0 && ( */}
                    {/*     <div className="event-modal-tags"> */}
                    {/*         {tags.map((tag, index) => ( */}
                    {/*             <span key={index} className="event-modal-tag"> */}
                    {/*                 {tag} */}
                    {/*             </span> */}
                    {/*         ))} */}
                    {/*     </div> */}
                    {/* )} */}

                </div>
            </Modal>
        </>
    );
}

export default EventCard;
