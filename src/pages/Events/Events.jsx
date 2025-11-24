import { useEffect, useState, useMemo } from "react";
import { motion } from "framer-motion";
import { apiService } from "../../services/api";
import Search from "../../components/Search/Search";
import Filters from "../../components/Filters/Filters";
import EventsSection from "../../components/EventsSection/EventsSection";
import ContactForm from "../../components/ContactForm/ContactForm";
import "./Events.css";

function EventsPage() {

  const pageVariants = {
    initial: { opacity: 0, x: "-100vw" },
    in: { opacity: 1, x: 0 },
    out: { opacity: 0, x: "100vw" },
  };

  const pageTransition = {
    type: "tween",
    ease: "easeInOut",
    duration: 0.6,
  };

  const [eventsData, setEventsData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [filters, setFilters] = useState({
    status: "all",
    dateFrom: "",
    dateTo: "",
  });

  const configEventsFilters = {
    buttonsFilters: [
      {
        key: "status",
        label: "Статус",
        options: [
          { value: "all", label: "Все" },
          { value: "upcoming", label: "Предстоящие" },
          { value: "completed", label: "Завершенные" },
        ],
      },
    ],
    dateFilter: {
      label: "Дата проведения",
      placeholder: "Выберите дату",
      selectedText: "Выбрана дата",
      fields: [
        { key: "dateFrom", label: "От" },
        { key: "dateTo", label: "До" },
      ],
    },
  };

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

  // Фильтрация и поиск
  const filteredEvents = useMemo(() => {
    let filtered = [...eventsData];

    // Поиск
    if (searchQuery) {
      filtered = filtered.filter((event) =>
        event.title.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Фильтр по статусу
    if (filters.status !== "all") {
      const now = new Date();
      filtered = filtered.filter((event) => {
        const eventDate = new Date(event.date_time);
        if (filters.status === "upcoming") {
          return eventDate >= now;
        } else if (filters.status === "completed") {
          return eventDate < now;
        }
        return true;
      });
    }

    // Фильтр по датам
    if (filters.dateFrom) {
      filtered = filtered.filter(
        (event) => new Date(event.date_time) >= new Date(filters.dateFrom)
      );
    }
    if (filters.dateTo) {
      filtered = filtered.filter(
        (event) => new Date(event.date_time) <= new Date(filters.dateTo)
      );
    }

    return filtered;
  }, [eventsData, searchQuery, filters]);

  // Разделение на предстоящие и завершенные
  const upcomingEvents = useMemo(() => {
    const now = new Date();
    return filteredEvents
      .filter((event) => new Date(event.date_time) >= now)
      .sort((a, b) => new Date(a.date_time) - new Date(b.date_time));
  }, [filteredEvents]);

  const completedEvents = useMemo(() => {
    const now = new Date();
    return filteredEvents
      .filter((event) => new Date(event.date_time) < now)
      .sort((a, b) => new Date(b.date_time) - new Date(a.date_time));
  }, [filteredEvents]);

  return (
    <motion.div
      className="events-page"
      initial="initial"
      animate="in"
      exit="out"
      variants={pageVariants}
      transition={pageTransition}
    >
      <div className="content">
        <div className="events-header">
          <h1>Мероприятия</h1>
          <p className="events-description">
            Здесь ты найдешь все актуальные проекты и мероприятия СНС УлГТУ.
            Присоединяйся к действующим проектам или следи за анонсами новых!
          </p>
        </div>

        {loading ? (
          <div className="loading">
            <p>Загрузка мероприятий...</p>
          </div>
        ) : (
          <>
            <Search
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
              totalCount={filteredEvents.length}
              placeholder="Поиск по названию..."
              counterLabel="Всего мероприятий:"
            />

            <Filters
              config={configEventsFilters}
              filters={filters}
              setFilters={setFilters}
            />

            <EventsSection
              title="Предстоящие события"
              events={upcomingEvents}
              emptyMessage="Пока нет запланированных мероприятий"
            />

            <EventsSection
              title="Завершенные мероприятия"
              events={completedEvents}
              emptyMessage="Завершенных мероприятий не найдено"
            />

            <ContactForm />
          </>
        )}
      </div>
    </motion.div>
  );
}

export default EventsPage;