import { useEffect, useState } from 'react';
import EventCard from '../../components/EventCard/EventCard';
// import 'dotenv/config';
import './Events.css';

function EventsPage() {
    const imageUrl = `uploads/project`;
    // const eventCard = await fetch(`${process.env.REACT_APP_API_URL}/project/1`);
    const [ eventCard, setEventCard ] = useState({});
    const [loading, setLoading] = useState(true);
    
        useEffect(() => { 
        async function fetchEvent() {
            try {
                const response = await fetch(`http://127.0.0.1:5000/project/1`);
                
                if (!response.ok) {
                    throw new Error(`HTTP error! Status: ${response.status}`);
                }
                
                const data = await response.json();
                
                setEventCard({
                    title: data.title,
                    description: data.description,
                    date: '17 октября',
                    time: '16:00',
                    location: 'Точка кипения УлГТУ',
                    registrationLink: data.link,
                    image: `http://127.0.0.1:5000/uploads/project/${data.photo}`,
                    tags: ['Квиз', 'Извилина', 'СНСУлГТУ'],
                    isNew: true
                });
            } catch (error) {
                console.error("Ошибка загрузки данных:", error);
            } finally {
                setLoading(false);
            }
        }
        
        fetchEvent();
    }, []);

    // const eventCard = fetch(`http://127.0.0.1:5000/project/1`);
    // const newSample = {
    //     title: eventCard.title,
    //     description: eventCard.description,
    //     date: '16 октября',
    //     time: '16:00',
    //     location: 'Точка кипения УлГТУ',
    //     registrationLink: eventCard.link,
    //     // image: `${process.env.REACT_APP_API_URL}/${imageUrl}${eventCard.image}`,
    //     image: `http://127.0.0.1/${imageUrl}/${eventCard.image}`,
    //     tags: ['Квиз', 'Извилина', 'СНСУлГТУ'],
    //     isNew: true
    // }
    const sampleEvent = {
        title: '🧩 Участвуй в научной-популярной игре «Извилина» 🧩',
        description: `Хочешь интересно провести время, познакомиться с новыми людьми и проверить свои знания?
Студенческое научное сообщество приглашает тебя на игру «Извилина»!

Это игра, где встречаются наука, логика и веселье. Каждый вопрос — новая возможность проявить смекалку и блеснуть эрудицией.

Участие командное! А если нет команды, то в регистрации ставь галочку «Я ищу команду»

Мероприятие проводится в рамках субсидии из федерального бюджета образовательным организациям высшего образования на реализацию мероприятий, направленных на поддержку студенческих научных сообществ`,
        date: '16 октября',
        time: '16:00',
        location: 'Точка кипения УлГТУ',
        registrationLink: 'https://forms.yandex.ru/cloud/68da...',
        image: '/images/events/izvilina.jpg',
        tags: ['Квиз', 'Извилина', 'СНСУлГТУ'],
        isNew: true
    };


    return (
        <div className="events-page">
            <div className="content">
                <h1>Мероприятия</h1>

                <div className="events-container">
                    {loading ? (
                        <div className="loading">Загрузка...</div>
                    ) : eventCard ? (
                        // Если данные загружены успешно
                        <EventCard {...eventCard} />
                    ) : (
                        // Если произошла ошибка
                        <EventCard {...sampleEvent} />
                    )}
                    
                    {/* Дополнительные карточки */}
                    {/* <EventCard {...sampleEvent} />
                    <EventCard {...sampleEvent} /> */}
                </div>
            </div>
        </div>
    );

}

export default EventsPage;
