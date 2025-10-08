import { useState } from 'react'
import Modal from '../Modal/Modal'
import './EventCard.css'

function EventCard({
    obj
}) {
    const [isModalOpen, setIsModalOpen] = useState(false)

    const shortDescription = obj.description.length > 100
        ? `${obj.description.substring(0, 100)}...`
        : obj.description
    const date = new Date(obj.date_time).toLocaleDateString('ru-RU')
    const time = new Date(obj.date_time).toLocaleTimeString('ru-RU', {hour: '2-digit', minute: '2-digit'})


    return (
        <>
            <div className="event-card">
                {/* {obj.isNew && <span className="event-badge">Новое</span>} */}

                <div className="event-image">
                    <img
                        src={'http://localhost:5000/uploads/project/' + obj.photo || '/images/default-event.jpg'}
                        alt={obj.title}
                        className="event-thumbnail"
                    />
                </div>

                <div className="event-content">
                    <h3 className="event-title">{obj.title}</h3>

                    <div className="event-details">
                        {obj.date_time && (
                            <div className="event-detail">
                                <span className="event-icon">🗓</span>
                                <span>{date}</span>
                            </div>
                        )}

                        {obj.date_time && (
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
                </div>
            </div>

            <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
                <div className="event-detail-modal">
                    <div className="event-modal-header">
                        <img
                            src={'http://localhost:5000/uploads/project/'+obj.photo || '/images/default-event.jpg'}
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
                </div>
            </Modal>
        </>
    )
}

export default EventCard
