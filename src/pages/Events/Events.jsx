import { useEffect, useState } from "react";
import EventCard from "../../components/EventCard/EventCard";
import { apiService } from "../../services/api";
import "./Events.css";

function EventsPage() {
  const [eventsData, setEventsData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchEvents() {
      try {
        const response = await apiService.getEvents();

        setEventsData(response.data);
      } catch (error) {
        console.error("Ошибка загрузки данных:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchEvents();
  }, []);

  const sampleEvent1 = {
    title: "Участвуй в научной-популярной игре «Извилина»",
    description: `Хочешь интересно провести время, познакомиться с новыми людьми и проверить свои знания?
Студенческое научное сообщество приглашает тебя на игру «Извилина»!

Это игра, где встречаются наука, логика и веселье. Каждый вопрос — новая возможность проявить смекалку и блеснуть эрудицией.

Участие командное! А если нет команды, то в регистрации ставь галочку «Я ищу команду»

Мероприятие проводится в рамках субсидии из федерального бюджета образовательным организациям высшего образования на реализацию мероприятий, направленных на поддержку студенческих научных сообществ`,
    date_time: "16.10.2024 16:00:00.000Z",
    location: "Точка кипения УлГТУ",
    registrationLink: "https://forms.yandex.ru/cloud/68da...",
    photo: "project_1760026689918.jpg",
    tags: ["Квиз", "Извилина", "СНСУлГТУ"],
    isNew: true,
  };

  const sampleEvent2 = {
    title: "Участвуй в научной-популярной игре «Извилина»",
    description: `Хочешь интересно провести время, познакомиться с новыми людьми и проверить свои знания?
Студенческое научное сообщество приглашает тебя на игру «Извилина»!

Это игра, где встречаются наука, логика и веселье. Каждый вопрос — новая возможность проявить смекалку и блеснуть эрудицией.

Участие командное! А если нет команды, то в регистрации ставь галочку «Я ищу команду»

Мероприятие проводится в рамках субсидии из федерального бюджета образовательным организациям высшего образования на реализацию мероприятий, направленных на поддержку студенческих научных сообществ`,
    date_time: "16.10.2024 16:00:00.000Z",
    location: "Точка кипения УлГТУ",
    registrationLink: "https://forms.yandex.ru/cloud/68da...",
    photo: "project_1760026689918.jpg",
    tags: ["Квиз", "Извилина", "СНСУлГТУ"],
    isNew: true,
  };

  return (
    <div className="events-page">
      <div className="content">
        <h1>Мероприятия</h1>

        <div className="events-container">
          {loading ? (
            <p>Загрузка...</p>
          ) : eventsData && eventsData.length > 0 ? (
            Array.isArray(eventsData) &&
            eventsData.map((o, i) => {
              return (
                <EventCard
                  obj={o}
                  key={o.id}
                  size={i === 0 ? "large" : "small"}
                />
              );
            })
          ) : (
            <>
              <EventCard obj={sampleEvent1} size="large" />
              <EventCard obj={sampleEvent2} size="small" />
              <EventCard obj={sampleEvent2} size="small" />
              <EventCard obj={sampleEvent2} size="small" />
              <EventCard obj={sampleEvent2} size="small" />
              <EventCard obj={sampleEvent2} size="small" />
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default EventsPage;
