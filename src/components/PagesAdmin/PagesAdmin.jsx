import { useState, useEffect } from "react";
import { apiService } from "../../services/api";
import { getPhotoUrl } from "../../services/utils";
import "./PagesAdmin.css";

function PagesAdmin() {
  const [activeTab, setActiveTab] = useState("page-settings");
  const [selectedPage, setSelectedPage] = useState("main");
  const [pages] = useState([
    { value: "main", label: "Главная страница" },
    { value: "event", label: "Страница мероприятий" },
    { value: "manager", label: "Страница участников" },
    { value: "about", label: "О нас" },
  ]);

  // Page settings
  const [pageData, setPageData] = useState({
    title: "",
    description: "",
    photo: null,
    photoPreview: null,
  });

  // Tags
  const [tags, setTags] = useState([]);
  const [tagFormData, setTagFormData] = useState({ text: "" });
  const [editingTagId, setEditingTagId] = useState(null);

  // Social networks
  const [socials, setSocials] = useState([]);
  const [socialFormData, setSocialFormData] = useState({
    name: "",
    link: "",
    photo: null,
    photoPreview: null,
  });
  const [editingSocialId, setEditingSocialId] = useState(null);

  // Target audience
  const [audiences, setAudiences] = useState([]);
  const [audienceFormData, setAudienceFormData] = useState({
    title: "",
    description: "",
    photo: null,
    photoPreview: null,
  });
  const [editingAudienceId, setEditingAudienceId] = useState(null);

  // Activities
  const [activities, setActivities] = useState([]);
  const [activityFormData, setActivityFormData] = useState({
    title: "",
    description: "",
    photo: null,
    photoPreview: null,
  });
  const [editingActivityId, setEditingActivityId] = useState(null);

  useEffect(() => {
    fetchPageData();
    fetchTags();
    fetchSocials();
    fetchAudiences();
    fetchActivities();
  }, [selectedPage]);

  // ============= PAGE SETTINGS =============
  async function fetchPageData() {
    try {
      const response = await apiService.getPageContent(selectedPage);
      setPageData({
        title: response.data.title || "",
        description: response.data.description || "",
        photo: null,
        photoPreview: response.data.photo
          ? getPhotoUrl(response.data.photo, "page")
          : null,
      });
    } catch (error) {
      console.error("Ошибка загрузки данных страницы:", error);
    }
  }

  const handlePageDataChange = (e) => {
    const { name, value } = e.target;
    setPageData((prev) => ({ ...prev, [name]: value }));
  };

  const handlePagePhotoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPageData((prev) => ({
          ...prev,
          photo: file,
          photoPreview: reader.result,
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handlePageSubmit = async (e) => {
    e.preventDefault();
    try {
      const formData = new FormData();
      formData.append("title", pageData.title);
      formData.append("description", pageData.description);
      if (pageData.photo) {
        formData.append("photo", pageData.photo);
      }

      await apiService.updatePageContent(selectedPage, formData);
      alert("Страница успешно обновлена!");
      fetchPageData();
    } catch (error) {
      console.error("Ошибка обновления страницы:", error);
      alert("Ошибка при сохранении данных");
    }
  };

  // ============= TAGS =============
  async function fetchTags() {
    try {
      const response = await apiService.getTags();
      setTags(response.data);
    } catch (error) {
      console.error("Ошибка загрузки тегов:", error);
    }
  }

  const handleTagSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingTagId) {
        await apiService.updateTag(editingTagId, tagFormData);
        alert("Тег успешно обновлен!");
      } else {
        await apiService.createTag(tagFormData);
        alert("Тег успешно добавлен!");
      }
      fetchTags();
      resetTagForm();
    } catch (error) {
      console.error("Ошибка при работе с тегом:", error);
      alert("Ошибка при сохранении данных");
    }
  };

  const handleEditTag = (tag) => {
    setEditingTagId(tag.id);
    setTagFormData({ text: tag.text });
  };

  const handleDeleteTag = async (id) => {
    if (!window.confirm("Вы уверены, что хотите удалить этот тег?")) return;
    try {
      await apiService.deleteTag(id);
      fetchTags();
      alert("Тег успешно удален!");
    } catch (error) {
      console.error("Ошибка удаления тега:", error);
      alert("Ошибка при удалении");
    }
  };

  const resetTagForm = () => {
    setTagFormData({ text: "" });
    setEditingTagId(null);
  };

  // ============= SOCIAL NETWORKS =============
  async function fetchSocials() {
    try {
      const response = await apiService.getSocialLinks();
      setSocials(response.data);
    } catch (error) {
      console.error("Ошибка загрузки соцсетей:", error);
    }
  }

  const handleSocialChange = (e) => {
    const { name, value } = e.target;
    setSocialFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSocialPhotoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setSocialFormData((prev) => ({
          ...prev,
          photo: file,
          photoPreview: reader.result,
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSocialSubmit = async (e) => {
    e.preventDefault();
    try {
      const formData = new FormData();
      formData.append("name", socialFormData.name);
      formData.append("link", socialFormData.link);
      if (socialFormData.photo) {
        formData.append("photo", socialFormData.photo);
      }

      if (editingSocialId) {
        await apiService.updateSocial(editingSocialId, formData);
        alert("Соцсеть успешно обновлена!");
      } else {
        await apiService.createSocial(formData);
        alert("Соцсеть успешно добавлена!");
      }
      fetchSocials();
      resetSocialForm();
    } catch (error) {
      console.error("Ошибка при работе с соцсетью:", error);
      alert("Ошибка при сохранении данных");
    }
  };

  const handleEditSocial = (social) => {
    setEditingSocialId(social.id);
    setSocialFormData({
      name: social.name,
      link: social.link,
      photo: null,
      photoPreview: social.photo ? getPhotoUrl(social.photo, "social") : null,
    });
  };

  const handleDeleteSocial = async (id) => {
    if (!window.confirm("Вы уверены, что хотите удалить эту соцсеть?")) return;
    try {
      await apiService.deleteSocial(id);
      fetchSocials();
      alert("Соцсеть успешно удалена!");
    } catch (error) {
      console.error("Ошибка удаления соцсети:", error);
      alert("Ошибка при удалении");
    }
  };

  const resetSocialForm = () => {
    setSocialFormData({
      name: "",
      link: "",
      photo: null,
      photoPreview: null,
    });
    setEditingSocialId(null);
  };

  // ============= TARGET AUDIENCE =============
  async function fetchAudiences() {
    try {
      const response = await apiService.getTargetAudience();
      setAudiences(response.data);
    } catch (error) {
      console.error("Ошибка загрузки целевой аудитории:", error);
    }
  }

  const handleAudienceChange = (e) => {
    const { name, value } = e.target;
    setAudienceFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleAudiencePhotoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setAudienceFormData((prev) => ({
          ...prev,
          photo: file,
          photoPreview: reader.result,
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAudienceSubmit = async (e) => {
    e.preventDefault();
    try {
      const formData = new FormData();
      formData.append("title", audienceFormData.title);
      formData.append("description", audienceFormData.description);
      if (audienceFormData.photo) {
        formData.append("photo", audienceFormData.photo);
      }

      if (editingAudienceId) {
        await apiService.updateAudience(editingAudienceId, formData);
        alert("Целевая аудитория успешно обновлена!");
      } else {
        await apiService.createAudience(formData);
        alert("Целевая аудитория успешно добавлена!");
      }
      fetchAudiences();
      resetAudienceForm();
    } catch (error) {
      console.error("Ошибка при работе с целевой аудиторией:", error);
      alert("Ошибка при сохранении данных");
    }
  };

  const handleEditAudience = (audience) => {
    setEditingAudienceId(audience.id);
    setAudienceFormData({
      title: audience.title,
      description: audience.description,
      photo: null,
      photoPreview: audience.photo
        ? getPhotoUrl(audience.photo, "audience")
        : null,
    });
  };

  const handleDeleteAudience = async (id) => {
    if (
      !window.confirm("Вы уверены, что хотите удалить эту целевую аудиторию?")
    )
      return;
    try {
      await apiService.deleteAudience(id);
      fetchAudiences();
      alert("Целевая аудитория успешно удалена!");
    } catch (error) {
      console.error("Ошибка удаления целевой аудитории:", error);
      alert("Ошибка при удалении");
    }
  };

  const resetAudienceForm = () => {
    setAudienceFormData({
      title: "",
      description: "",
      photo: null,
      photoPreview: null,
    });
    setEditingAudienceId(null);
  };

  // ============= ACTIVITIES =============
  async function fetchActivities() {
    try {
      const response = await apiService.getActivities();
      setActivities(response.data);
    } catch (error) {
      console.error("Ошибка загрузки активностей:", error);
    }
  }

  const handleActivityChange = (e) => {
    const { name, value } = e.target;
    setActivityFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleActivityPhotoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setActivityFormData((prev) => ({
          ...prev,
          photo: file,
          photoPreview: reader.result,
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleActivitySubmit = async (e) => {
    e.preventDefault();
    try {
      const formData = new FormData();
      formData.append("title", activityFormData.title);
      formData.append("description", activityFormData.description);
      if (activityFormData.photo) {
        formData.append("photo", activityFormData.photo);
      }

      if (editingActivityId) {
        await apiService.updateActivity(editingActivityId, formData);
        alert("Активность успешно обновлена!");
      } else {
        await apiService.createActivity(formData);
        alert("Активность успешно добавлена!");
      }
      fetchActivities();
      resetActivityForm();
    } catch (error) {
      console.error("Ошибка при работе с активностью:", error);
      alert("Ошибка при сохранении данных");
    }
  };

  const handleEditActivity = (activity) => {
    setEditingActivityId(activity.id);
    setActivityFormData({
      title: activity.title,
      description: activity.description,
      photo: null,
      photoPreview: activity.photo
        ? getPhotoUrl(activity.photo, "activities")
        : null,
    });
  };

  const handleDeleteActivity = async (id) => {
    if (!window.confirm("Вы уверены, что хотите удалить эту активность?"))
      return;
    try {
      await apiService.deleteActivity(id);
      fetchActivities();
      alert("Активность успешно удалена!");
    } catch (error) {
      console.error("Ошибка удаления активности:", error);
      alert("Ошибка при удалении");
    }
  };

  const resetActivityForm = () => {
    setActivityFormData({
      title: "",
      description: "",
      photo: null,
      photoPreview: null,
    });
    setEditingActivityId(null);
  };

  return (
    <div className="pages-admin">
      <h1>Управление страницами</h1>

      {/* Tabs */}
      <div className="admin-tabs">
        <button
          className={`tab-btn ${activeTab === "page-settings" ? "active" : ""}`}
          onClick={() => setActiveTab("page-settings")}
        >
          Настройки страницы
        </button>
        <button
          className={`tab-btn ${activeTab === "tags" ? "active" : ""}`}
          onClick={() => setActiveTab("tags")}
        >
          Теги
        </button>
        <button
          className={`tab-btn ${activeTab === "socials" ? "active" : ""}`}
          onClick={() => setActiveTab("socials")}
        >
          Социальные сети
        </button>
        <button
          className={`tab-btn ${activeTab === "audience" ? "active" : ""}`}
          onClick={() => setActiveTab("audience")}
        >
          Целевая аудитория
        </button>
        <button
          className={`tab-btn ${activeTab === "activities" ? "active" : ""}`}
          onClick={() => setActiveTab("activities")}
        >
          Активности
        </button>
      </div>

      {/* PAGE SETTINGS TAB */}
      {activeTab === "page-settings" && (
        <div className="tab-content">
          <div className="page-selector">
            <label htmlFor="page-select">Выберите страницу:</label>
            <select
              id="page-select"
              value={selectedPage}
              onChange={(e) => setSelectedPage(e.target.value)}
            >
              {pages.map((page) => (
                <option key={page.value} value={page.value}>
                  {page.label}
                </option>
              ))}
            </select>
          </div>

          <form onSubmit={handlePageSubmit} className="admin-form">
            <div className="form-group">
              <label htmlFor="title">Заголовок</label>
              <input
                type="text"
                id="title"
                name="title"
                value={pageData.title}
                onChange={handlePageDataChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="description">Описание</label>
              <textarea
                id="description"
                name="description"
                value={pageData.description}
                onChange={handlePageDataChange}
                rows="5"
                required
              ></textarea>
            </div>

            {selectedPage === "main" && (
              <div className="form-group">
                <label htmlFor="photo">Главное изображение</label>
                <input
                  type="file"
                  id="photo"
                  name="photo"
                  onChange={handlePagePhotoChange}
                  accept="image/*"
                />
                {pageData.photoPreview && (
                  <div className="photo-preview">
                    <img src={pageData.photoPreview} alt="Предпросмотр" />
                  </div>
                )}
              </div>
            )}

            <button type="submit" className="btn-submit">
              Сохранить изменения
            </button>
          </form>
        </div>
      )}

      {/* TAGS TAB */}
      {activeTab === "tags" && (
        <div className="tab-content">
          <div className="admin-layout">
            <div className="admin-form-column">
              <h2>{editingTagId ? "Редактирование тега" : "Добавление тега"}</h2>
              <form onSubmit={handleTagSubmit} className="admin-form">
                <div className="form-group">
                  <label htmlFor="tag-text">Название тега</label>
                  <input
                    type="text"
                    id="tag-text"
                    value={tagFormData.text}
                    onChange={(e) =>
                      setTagFormData({ text: e.target.value })
                    }
                    required
                  />
                </div>

                <div className="form-actions">
                  <button type="submit" className="btn-submit">
                    {editingTagId ? "Обновить" : "Добавить"}
                  </button>
                  {editingTagId && (
                    <button
                      type="button"
                      className="btn-cancel"
                      onClick={resetTagForm}
                    >
                      Отменить
                    </button>
                  )}
                </div>
              </form>
            </div>

            <div className="admin-list-column">
              <h2>Список тегов</h2>
              <div className="items-list">
                {tags.map((tag) => (
                  <div key={tag.id} className="admin-item-card">
                    <span className="tag-badge">{tag.text}</span>
                    <div className="admin-item-actions">
                      <button
                        className="btn-edit"
                        onClick={() => handleEditTag(tag)}
                      >
                        Редактировать
                      </button>
                      <button
                        className="btn-delete"
                        onClick={() => handleDeleteTag(tag.id)}
                      >
                        Удалить
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SOCIAL NETWORKS TAB */}
      {activeTab === "socials" && (
        <div className="tab-content">
          <div className="admin-layout">
            <div className="admin-form-column">
              <h2>
                {editingSocialId
                  ? "Редактирование соцсети"
                  : "Добавление соцсети"}
              </h2>
              <form onSubmit={handleSocialSubmit} className="admin-form">
                <div className="form-group">
                  <label htmlFor="social-name">Название</label>
                  <input
                    type="text"
                    id="social-name"
                    name="name"
                    value={socialFormData.name}
                    onChange={handleSocialChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="social-link">Ссылка</label>
                  <input
                    type="url"
                    id="social-link"
                    name="link"
                    value={socialFormData.link}
                    onChange={handleSocialChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="social-photo">Иконка</label>
                  <input
                    type="file"
                    id="social-photo"
                    onChange={handleSocialPhotoChange}
                    accept="image/*"
                  />
                  {socialFormData.photoPreview && (
                    <div className="photo-preview">
                      <img
                        src={socialFormData.photoPreview}
                        alt="Предпросмотр"
                      />
                    </div>
                  )}
                </div>

                <div className="form-actions">
                  <button type="submit" className="btn-submit">
                    {editingSocialId ? "Обновить" : "Добавить"}
                  </button>
                  {editingSocialId && (
                    <button
                      type="button"
                      className="btn-cancel"
                      onClick={resetSocialForm}
                    >
                      Отменить
                    </button>
                  )}
                </div>
              </form>
            </div>

            <div className="admin-list-column">
              <h2>Список соцсетей</h2>
              <div className="items-list">
                {socials.map((social) => (
                  <div key={social.id} className="admin-item-card">
                    <div className="admin-item-content">
                      {social.photo && (
                        <img
                          src={getPhotoUrl(social.photo, "social")}
                          alt={social.name}
                          className="admin-item-icon"
                        />
                      )}
                      <div>
                        <h3>{social.name}</h3>
                        <a
                          href={social.link}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {social.link}
                        </a>
                      </div>
                    </div>
                    <div className="admin-item-actions">
                      <button
                        className="btn-edit"
                        onClick={() => handleEditSocial(social)}
                      >
                        Редактировать
                      </button>
                      <button
                        className="btn-delete"
                        onClick={() => handleDeleteSocial(social.id)}
                      >
                        Удалить
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TARGET AUDIENCE TAB */}
      {activeTab === "audience" && (
        <div className="tab-content">
          <div className="admin-layout">
            <div className="admin-form-column">
              <h2>
                {editingAudienceId
                  ? "Редактирование целевой аудитории"
                  : "Добавление целевой аудитории"}
              </h2>
              <form onSubmit={handleAudienceSubmit} className="admin-form">
                <div className="form-group">
                  <label htmlFor="audience-title">Заголовок</label>
                  <input
                    type="text"
                    id="audience-title"
                    name="title"
                    value={audienceFormData.title}
                    onChange={handleAudienceChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="audience-description">Описание</label>
                  <textarea
                    id="audience-description"
                    name="description"
                    value={audienceFormData.description}
                    onChange={handleAudienceChange}
                    rows="4"
                    required
                  ></textarea>
                </div>

                <div className="form-group">
                  <label htmlFor="audience-photo">Иконка</label>
                  <input
                    type="file"
                    id="audience-photo"
                    onChange={handleAudiencePhotoChange}
                    accept="image/*"
                  />
                  {audienceFormData.photoPreview && (
                    <div className="photo-preview">
                      <img
                        src={audienceFormData.photoPreview}
                        alt="Предпросмотр"
                      />
                    </div>
                  )}
                </div>

                <div className="form-actions">
                  <button type="submit" className="btn-submit">
                    {editingAudienceId ? "Обновить" : "Добавить"}
                  </button>
                  {editingAudienceId && (
                    <button
                      type="button"
                      className="btn-cancel"
                      onClick={resetAudienceForm}
                    >
                      Отменить
                    </button>
                  )}
                </div>
              </form>
            </div>

            <div className="admin-list-column">
              <h2>Список целевой аудитории</h2>
              <div className="items-list">
                {audiences.map((audience) => (
                  <div key={audience.id} className="admin-item-card">
                    <div className="admin-item-content">
                      {audience.photo && (
                        <img
                          src={getPhotoUrl(audience.photo, "audience")}
                          alt={audience.title}
                          className="admin-item-icon"
                        />
                      )}
                      <div>
                        <h3>{audience.title}</h3>
                        <p>{audience.description}</p>
                      </div>
                    </div>
                    <div className="admin-item-actions">
                      <button
                        className="btn-edit"
                        onClick={() => handleEditAudience(audience)}
                      >
                        Редактировать
                      </button>
                      <button
                        className="btn-delete"
                        onClick={() => handleDeleteAudience(audience.id)}
                      >
                        Удалить
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ACTIVITIES TAB */}
      {activeTab === "activities" && (
        <div className="tab-content">
          <div className="admin-layout">
            <div className="admin-form-column">
              <h2>
                {editingActivityId
                  ? "Редактирование активности"
                  : "Добавление активности"}
              </h2>
              <form onSubmit={handleActivitySubmit} className="admin-form">
                <div className="form-group">
                  <label htmlFor="activity-title">Заголовок</label>
                  <input
                    type="text"
                    id="activity-title"
                    name="title"
                    value={activityFormData.title}
                    onChange={handleActivityChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="activity-description">Описание</label>
                  <textarea
                    id="activity-description"
                    name="description"
                    value={activityFormData.description}
                    onChange={handleActivityChange}
                    rows="4"
                    required
                  ></textarea>
                </div>

                <div className="form-group">
                  <label htmlFor="activity-photo">Иконка</label>
                  <input
                    type="file"
                    id="activity-photo"
                    onChange={handleActivityPhotoChange}
                    accept="image/*"
                  />
                  {activityFormData.photoPreview && (
                    <div className="photo-preview">
                      <img
                        src={activityFormData.photoPreview}
                        alt="Предпросмотр"
                      />
                    </div>
                  )}
                </div>

                <div className="form-actions">
                  <button type="submit" className="btn-submit">
                    {editingActivityId ? "Обновить" : "Добавить"}
                  </button>
                  {editingActivityId && (
                    <button
                      type="button"
                      className="btn-cancel"
                      onClick={resetActivityForm}
                    >
                      Отменить
                    </button>
                  )}
                </div>
              </form>
            </div>

            <div className="admin-list-column">
              <h2>Список активностей</h2>
              <div className="items-list">
                {activities.map((activity) => (
                  <div key={activity.id} className="admin-item-card">
                    <div className="admin-item-content">
                      {activity.photo && (
                        <img
                          src={getPhotoUrl(activity.photo, "activitie")}
                          alt={activity.title}
                          className="admin-item-icon"
                        />
                      )}
                      <div>
                        <h3>{activity.title}</h3>
                        <p>{activity.description}</p>
                      </div>
                    </div>
                    <div className="admin-item-actions">
                      <button
                        className="btn-edit"
                        onClick={() => handleEditActivity(activity)}
                      >
                        Редактировать
                      </button>
                      <button
                        className="btn-delete"
                        onClick={() => handleDeleteActivity(activity.id)}
                      >
                        Удалить
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default PagesAdmin;