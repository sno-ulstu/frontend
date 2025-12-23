import { useState, useEffect } from "react";
import MemberCard from "../MemberCard/MemberCard";
import { getPhotoUrl, getRoleLabel } from "../../services/utils";
import { apiService } from "../../services/api";
import "./MembersAdmin.css";

function MembersAdmin() {
  const [members, setMembers] = useState([]);
  const [roles, setRoles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [formMode, setFormMode] = useState("add");
  const [editingMemberId, setEditingMemberId] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    position: "PARTICIPANT",
    photo: null,
    photoPreview: null,
    email: "",
    tg: "",
    vk: "",
    about: "",
  });

  const memberPreview = {
    name: formData.name || "Имя Фамилия",
    position: formData.position || "Должность",
    photo: formData.photoPreview || "/images/members/default.jpg",
    email: formData.email || "",
    tg: formData.tg || "",
    vk: formData.vk || "",
    about: formData.about || "Информация о участнике",
    organizedEvents: [],
  };

  useEffect(() => {
    fetchMembers();
    fetchMembersRoles();
  }, []);

  async function fetchMembers() {
    try {
      setLoading(true);
      const response = await apiService.getMembers();

      setMembers(response.data);
    } catch (error) {
      console.error("Ошибка при загрузке участников:", error);
    } finally {
      setLoading(false);
    }
  }

  async function fetchMembersRoles() {
    try {
      const response = await apiService.getMembersRoles();
      setRoles(response.data);
    } catch (error) {
      console.error("Ошибка при загрузке ролей участников:", error);
      setRoles([]);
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
      console.log(file.name);
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formDataToSend = new FormData();
    formDataToSend.append("name", formData.name);
    formDataToSend.append("position", formData.position);
    formDataToSend.append("about", formData.about);
    formDataToSend.append("email", formData.email);
    formDataToSend.append("tg", formData.tg);
    formDataToSend.append("vk", formData.vk);

    if (formData.photo) {
      formDataToSend.append("photo", formData.photo);
    }

    try {
      let response;

      if (formMode === "add") {
        response = await apiService.createMember(formDataToSend);
      } else {
        response = await apiService.updateMember(
          editingMemberId,
          formDataToSend
        );
      }

      fetchMembers();

      resetForm();

      alert(
        formMode === "add"
          ? "Участник успешно добавлен!"
          : "Участник успешно обновлен!"
      );
    } catch (error) {
      console.error("Ошибка при отправке формы:", error);
      alert("Ошибка при сохранении данных");
    }
  };

  const handleEdit = (member) => {
    setFormMode("edit");
    setEditingMemberId(member.id);

    console.log(member);
    setFormData({
      name: member.name || "",
      position: member.position || "PARTICIPANT",
      photo: null,
      photoPreview: member.photo
        ? getPhotoUrl(member.photo, "manager")
        : "/images/members/default.jpg",
      email: member.email || "",
      tg: member.tg || "",
      vk: member.vk || "",
      about: member.about || "",
    });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Вы уверены, что хотите удалить этого участника?")) {
      return;
    }

    try {
      await apiService.deleteMember(id);

      fetchMembers();
      alert("Участник успешно удален!");
    } catch (error) {
      console.error("Ошибка при удалении участника:", error);
      alert("Ошибка при удалении участника");
    }
  };

  const resetForm = () => {
    setFormData({
      name: "",
      position: "PARTICIPANT",
      photo: null,
      photoPreview: null,
      email: "",
      tg: "",
      vk: "",
      about: "",
    });
    setFormMode("add");
    setEditingMemberId(null);
  };

  return (
    <div className="members-admin">
      <div className="admin-layout">
        <div className="admin-form-column">
          <h2>
            {formMode === "add"
              ? "Добавление участника"
              : "Редактирование участника"}
          </h2>

          <form onSubmit={handleSubmit} className="admin-form">
            <div className="form-group">
              <label htmlFor="name">Имя и фамилия</label>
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
              <label htmlFor="position">Должность</label>
              <select
                id="position"
                name="position"
                value={formData.position}
                onChange={handleChange}
                required
              >
                {roles.map((role) => (
                  <option key={role.value} value={role.value}>
                    {role.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="photo">Фото</label>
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

            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label htmlFor="telegram">Telegram</label>
              <input
                type="text"
                id="tg"
                name="tg"
                value={formData.tg}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label htmlFor="vk">ВКонтакте</label>
              <input
                type="text"
                id="vk"
                name="vk"
                value={formData.vk}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label htmlFor="about">О себе</label>
              <textarea
                id="about"
                name="about"
                value={formData.about}
                onChange={handleChange}
                rows="5"
              ></textarea>
            </div>

            <div className="form-actions">
              <button type="submit" className="btn-submit">
                {formMode === "add"
                  ? "Добавить участника"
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
            <MemberCard obj={memberPreview} />
          </div>
        </div>
      </div>
      <div className="admin-items-list">
        <h2>Список участников</h2>

        {loading ? (
          <div className="loading">Загрузка...</div>
        ) : members.length > 0 ? (
          <div className="members-grid">
            {members.map((member) => (
              <div key={member.id} className="admin-item-card">
                <div className="admin-item-content">
                  <img
                    src={
                      member.photo
                        ? getPhotoUrl(member.photo, "manager")
                        : "/images/members/default.jpg"
                    }
                    alt="Фото участника"
                    className="admin-item-thumbnail"
                  />
                  <div className="admin-item-details">
                    <h3>{member.name}</h3>
                    <p>{getRoleLabel(member.position)}</p>
                  </div>
                </div>
                <div className="admin-item-actions">
                  <button
                    className="btn-edit"
                    onClick={() => handleEdit(member)}
                  >
                    Редактировать
                  </button>
                  <button
                    className="btn-delete"
                    onClick={() => handleDelete(member.id)}
                  >
                    Удалить
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="empty-list">Нет добавленных участников</div>
        )}
      </div>
    </div>
  );
}

export default MembersAdmin;
