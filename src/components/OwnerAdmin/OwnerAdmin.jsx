import { useState, useEffect } from "react";
import { apiService } from "../../services/api";
import "./OwnerAdmin.css";

function EventsAdmin() {
  const [managers, setManagers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [formMode, setFormMode] = useState("add");
  const [editingManagerId, setEditingManagerId] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    password: "",
  });

  useEffect(() => {
    fetchManagers();
  }, []);

  async function fetchManagers() {
    try {
      setLoading(true);
      const response = await apiService.getMembers();

      setManagers(response.data);
    } catch (error) {
      console.error("Ошибка при загрузке админов: ", error);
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

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formDataToSend = new FormData();
    formDataToSend.append("name", formData.name);
    formDataToSend.append("password", formData.password);
    try {
      let response;

      if (formMode === "add") {
        response = await apiService.createMember(formDataToSend);
      } else {
        response = await apiService.updateMember(
          editingManagerId,
          formDataToSend
        );
      }

      fetchManagers();

      resetForm();

      alert(
        formMode === "add"
          ? "Администратор успешно добавлен!"
          : "Администратор успешно обновлен!"
      );
    } catch (error) {
      console.error("Ошибка при отправке формы:", error);
      alert("Ошибка при сохранении данных");
    }
  };

  const handleEdit = (manager) => {
    setFormMode("edit");
    setEditingManagerId(manager.id);

    setFormData({
      name: manager.name,
      password: "",
    });
  };

  const handleDelete = async (id) => {
    if (
      !window.confirm("Вы уверены, что хотите удалить этого администратора?")
    ) {
      return;
    }

    try {
      await apiService.deleteMember(id);

      fetchManagers();
      alert("Администратор успешно удалено!");
    } catch (error) {
      console.error("Ошибка при удалении администратора:", error);
      alert("Ошибка при удалении администратора");
    }
  };

  const resetForm = () => {
    setFormData({
      name: "",
      password: "",
    });
    setFormMode("add");
    setEditingManagerId(null);
  };

  return (
    <div className="managers-admin">
      <div className="admin-manager-layout">
        {/* Левая колонка с формой */}
        <div className="admin-form-column">
          <h2>
            {formMode === "add"
              ? "Добавление администратора"
              : "Редактирование администратора"}
          </h2>

          <form onSubmit={handleSubmit} className="admin-form">
            <div className="form-group">
              <label htmlFor="title">Имя администратора</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="title">Пароль</label>
              <input
                type="text"
                id="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-actions">
              <button type="submit" className="btn-submit">
                {formMode === "add"
                  ? "Добавить администратора"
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
      </div>

      {/* Список мероприятий */}
      <div className="admin-items-list">
        <h2></h2>

        {loading ? (
          <div className="loading">Загрузка...</div>
        ) : managers.length > 0 ? (
          <div className="events-grid">
            {managers.map((manager) => (
              <div key={manager.id} className="admin-item-card">
                <div className="admin-item-content">
                  <div className="admin-item-details">
                    <h3>{manager.name}</h3>
                    <p>ID: {manager.name}</p>
                  </div>
                </div>
                <div className="admin-item-actions">
                  <button
                    className="btn-edit"
                    onClick={() => handleEdit(manager)}
                  >
                    Редактировать
                  </button>
                  <button
                    className="btn-delete"
                    onClick={() => handleDelete(manager.id)}
                  >
                    Удалить
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="empty-list">Нет добавленных администраторов</div>
        )}
      </div>
    </div>
  );
}

export default EventsAdmin;
