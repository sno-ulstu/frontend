import { useState, useEffect } from "react";
import EventCard from "../../components/EventCard/EventCard";
import { API_URL } from "../../config/api";
import { apiService } from "../../services/api";
import "./EventsAdmin.css";

function EventsAdmin() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [formMode, setFormMode] = useState("add");
  const [editingEventId, setEditingEventId] = useState(null);

  const [formData, setFormData] = useState({
    title: "",
    director_id: "",
    description: "",
    date_time: "",
    location: "",
    link: "",
    photo: null,
    photoPreview: null,
  });

  const eventPreview = {
    id: 999,
    title: formData.title || "Название мероприятия",
    description: formData.description || "Описание мероприятия",
    date_time: formData.date_time || new Date().toISOString(),
    location: formData.location || "Точка кипения УлГТУ",
    link: formData.link || "",
    photo: formData.photoPreview || "/images/default-event.jpg",
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  async function fetchEvents() {
    try {
      setLoading(true);
      const response = await apiService.getEvents();

      console.log("События получены:", response.data);
      setEvents(response.data);
    } catch (err) {
      console.error("Ошибка при загрузке событий:", err);
    } finally {
      setLoading(false);
    }
  }

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handlePhotoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData((prev) => ({
          ...prev,
          photo: file,
          photoPreview: reader.result,
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formDataToSend = new FormData();
    formDataToSend.append("title", formData.title);
    formDataToSend.append("director_id", formData.director_id);
    formDataToSend.append("description", formData.description);
    formDataToSend.append("date_time", formData.date_time);
    formDataToSend.append("location", formData.location);
    formDataToSend.append("link", formData.link);

    if (formData.photo) {
      formDataToSend.append("photo", formData.photo);
    }

    try {
      let response;

      if (formMode === "add") {
        response = await apiService.createEvent(formDataToSend);
      } else {
        response = await apiService.updateEvent(editingEventId, formDataToSend);
      }

      fetchEvents();

      resetForm();

      alert(
        formMode === "add"
          ? "Мероприятие успешно добавлено!"
          : "Мероприятие успешно обновлено!"
      );
    } catch (error) {
      console.error("Ошибка при отправке формы:", error);
      if (error.response && error.response.data) {
        console.error("Данные ошибки:", error.response.data);
        alert(
          `Ошибка: ${
            error.response.data.message || "Неизвестная ошибка сервера"
          }`
        );
      } else {
        alert("Ошибка при сохранении данных");
      }
    }
  };

  const handleEdit = (event) => {
    setFormMode("edit");
    setEditingEventId(event.id);

    const dateTime = event.date_time ? new Date(event.date_time) : new Date();
    const formattedDateTime = dateTime.toISOString().slice(0, 16);

    setFormData({
      title: event.title || "",
      director_id: event.director_id || "",
      description: event.description || "",
      date_time: formattedDateTime,
      location: event.location || "",
      link: event.link || "",
      photo: null,
      photoPreview: event.photo
        ? `${API_URL}/uploads/project/${event.photo}`
        : "/images/default-event.jpg",
    });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Вы уверены, что хотите удалить это мероприятие?")) {
      return;
    }

    try {
      await apiService.deleteEvent(id);

      fetchEvents();
      alert("Мероприятие успешно удалено!");
    } catch (error) {
      console.error("Ошибка при удалении мероприятия:", error);
      alert("Ошибка при удалении мероприятия");
    }
  };

  const resetForm = () => {
    setFormData({
      title: "",
      description: "",
      date_time: "",
      location: "",
      link: "",
      photo: null,
      photoPreview: null,
    });
    setFormMode("add");
    setEditingEventId(null);
  };

  return (
    <div className="events-admin">
      <div className="admin-layout">
        {/* Левая колонка с формой */}
        <div className="admin-form-column">
          <h2>
            {formMode === "add"
              ? "Добавление мероприятия"
              : "Редактирование мероприятия"}
          </h2>

          <form onSubmit={handleSubmit} className="admin-form">
            <div className="form-group">
              <label htmlFor="title">Название мероприятия</label>
              <input
                type="text"
                id="title"
                name="title"
                value={formData.title}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="title">Организатор</label>
              <input
                type="text"
                id="director_id"
                name="director_id"
                value={formData.director_id}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="date_time">Дата и время</label>
              <input
                type="datetime-local"
                id="date_time"
                name="date_time"
                value={formData.date_time}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="location">Место проведения</label>
              <input
                type="text"
                id="location"
                name="location"
                value={formData.location}
                onChange={handleChange}
                required
              />
            </div>

            {/* TODO: registration link in backend */}
            {/* <div className="form-group"> */}
            {/*     <label htmlFor="link">Ссылка на регистрацию</label> */}
            {/*     <input */}
            {/*         type="text" */}
            {/*         id="link" */}
            {/*         name="link" */}
            {/*         value={formData.link} */}
            {/*         onChange={handleChange} */}
            {/*     /> */}
            {/* </div> */}

            <div className="form-group">
              <label htmlFor="description">Описание</label>
              <textarea
                id="description"
                name="description"
                value={formData.description}
                onChange={handleChange}
                rows="6"
                required
              ></textarea>
            </div>

            <div className="form-group">
              <label htmlFor="photo">Изображение</label>
              <input
                type="file"
                id="photo"
                name="photo"
                onChange={handlePhotoChange}
                accept="image/*"
              />
              {formData.photoPreview && (
                <div className="photo-preview">
                  <img src={formData.photoPreview} alt="Предпросмотр" />
                </div>
              )}
            </div>

            <div className="form-actions">
              <button type="submit" className="btn-submit">
                {formMode === "add"
                  ? "Добавить мероприятие"
                  : "Сохранить изменения"}
              </button>
              {formMode === "edit" && (
                <button
                  type="button"
                  className="btn-cancel"
                  onClick={resetForm}
                >
                  Отменить
                </button>
              )}
            </div>
          </form>
        </div>

        {/* Правая колонка с превью */}
        <div className="admin-preview-column">
          <h2>Предпросмотр</h2>
          <div className="card-preview">
            <EventCard obj={eventPreview} size="large" />
          </div>
        </div>
      </div>

      {/* Список мероприятий */}
      <div className="admin-items-list">
        <h2>Список мероприятий</h2>

        {loading ? (
          <div className="loading">Загрузка...</div>
        ) : events.length > 0 ? (
          <div className="events-grid">
            {events.map((event) => (
              <div key={event.id} className="admin-item-card">
                <div className="admin-item-content">
                  <img
                    src={
                      event.photo
                        ? `${API_URL}/uploads/project/${event.photo}`
                        : "/images/default-event.jpg"
                    }
                    alt={event.title}
                    className="admin-item-thumbnail"
                  />
                  <div className="admin-item-details">
                    <h3>{event.title}</h3>
                    <p>
                      {event.date_time
                        ? new Date(event.date_time).toLocaleString("ru-RU")
                        : "Дата не указана"}
                    </p>
                    <p className="event-location">
                      {event.location || "Место не указано"}
                    </p>
                  </div>
                </div>
                <div className="admin-item-actions">
                  <button
                    className="btn-edit"
                    onClick={() => handleEdit(event)}
                  >
                    Редактировать
                  </button>
                  <button
                    className="btn-delete"
                    onClick={() => handleDelete(event.id)}
                  >
                    Удалить
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="empty-list">Нет добавленных мероприятий</div>
        )}
      </div>
    </div>
  );
}

export default EventsAdmin;
