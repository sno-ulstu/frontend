import { useState } from 'react'
import { Link } from 'react-router-dom'
import Modal from '../Modal/Modal'
import './MemberCard.css'

function MemberCard({
  obj
}) {
  const [isModalOpen, setIsModalOpen] = useState(false)

  return (
    <>
      <div className='member-card'>
        <div className='member-card-inner'>
          <div className='member-main-info'>
            <div className='member-photo-container'>
              <img
                src={'http://localhost:5000/uploads/manager/' + obj.photo || '/images/default-avatar.jpg'}
                alt={obj.name}
                className='member-photo'
              />
            </div>

            <div className='member-basic-details'>
              <h3 className='member-name'>{obj.name}</h3>
              {obj.position && <p className='member-position'>{obj.position}</p>}
              
              <button
                className='btn-member-toggle'
                onClick={() => setIsModalOpen(true)}
              >
                Подробнее
              </button>
            </div>
          </div>
        </div>
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
        <div className='member-detail-modal'>
          <div className='member-modal-header'>
            <div className='member-modal-photo-container'>
              <img
                src={'http://localhost:5000/uploads/member/' + obj.photo || '/images/default-avatar.jpg'}
                alt={obj.name}
                className='member-modal-photo'
              />
            </div>
            
            <div className='member-modal-title'>
              <h2>{obj.name}</h2>
              {obj.position && <h3 className='member-modal-position'>{obj.position}</h3>}
            </div>
          </div>
          
          {obj.about && (
            <div className='member-modal-section'>
              <h4 className='modal-section-title'>О себе</h4>
              <p className='member-modal-about'>{obj.about}</p>
            </div>
          )}
          
          {/* {obj.contacts && Object.keys(obj.contacts).length > 0 && (
            <div className='member-modal-section'>
              <h4 className='modal-section-title'>Контакты</h4>
              <div className='member-modal-contacts'>
                {contacts.email && (
                  <a href={`mailto:${contacts.email}`} className='modal-contact-item'>
                    <span className='modal-contact-icon'>✉️</span>
                    <span className='modal-contact-value'>{contacts.email}</span>
                  </a>
                )}
                {contacts.telegram && (
                  <a href={`https://t.me/${contacts.telegram}`} className='modal-contact-item' target='_blank' rel='noopener noreferrer'>
                    <span className='modal-contact-icon'>📱</span>
                    <span className='modal-contact-value'>@{contacts.telegram}</span>
                  </a>
                )}
                {contacts.vk && (
                  <a href={contacts.vk} className='modal-contact-item' target='_blank' rel='noopener noreferrer'>
                    <span className='modal-contact-icon'>💬</span>
                    <span className='modal-contact-value'>VK</span>
                  </a>
                )}
              </div>
            </div>
          )} */}
          
          {obj.director_projects && obj.director_projects.length > 0 && (
            <div className='member-modal-section'>
              <h4 className='modal-section-title'>Организованные мероприятия</h4>
              <ul className='member-modal-events-list'>
                {obj.director_projects.map(event => {
                  return <li key={event.id} className='member-modal-event-item'>
                    <Link to={`/events/${event.id}`} className='modal-event-link'>
                      {event.title}
                    </Link>
                    <span className='modal-event-date'>{event.date}</span>
                  </li>
                })}
              </ul>
            </div>
          )}
        </div>
      </Modal>
    </>
  )
}

export default MemberCard