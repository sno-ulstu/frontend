import "./Home.css";
import { useState, useEffect } from "react";
import { apiService } from "../../services/api";
import { API_URL } from "../../config/api";
import team from "../../assets/team.svg";
import vk from "../../assets/vk.svg";
import tg from "../../assets/tg.svg";
function HomePage() {
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    async function fetchImages() {
      try {
        const response = await apiService.getMembersImages();

        console.log(response.data);
        setImages(response.data);
      } catch (error) {
        console.error("Ошибка загрузки данных:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchImages();
  }, []);
  return (
    <div className="home-page">
      <div className="content">
        <div className="info-block">
          <div className="info">
            <h1>Студенческое научное сообщество УлГТУ</h1>
            <p>
              Наше сообщество призвано объединить студентов Университета,
              желающих участвовать в научно-исследовательской, практической и
              проектной работе
            </p>

            <ul className="social-links">
              <li>
                <a
                  href="https://vk.com/sno_ulstu"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <img src={vk} alt="VK" className="social-icon" />
                  <span className="social-text">Мы в VK</span>
                </a>
              </li>
              <li>
                <a
                  href="https://t.me/sno_ulstu"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <img src={tg} alt="Telegram" className="social-icon" />
                  <span className="social-text">Мы в Telegram</span>
                </a>
              </li>
            </ul>

            <div className="members-section">
              <div className="avatars">
                {loading || !images || images.length === 0 ? (
                  <>
                    <img
                      src="/images/member1.jpg"
                      alt="У 1"
                      className="avatar"
                    />
                    <img
                      src="/images/member2.jpg"
                      alt="У 2"
                      className="avatar"
                    />
                    <img
                      src="/images/member3.jpg"
                      alt="У 3"
                      className="avatar"
                    />
                    <img
                      src="/images/member4.jpg"
                      alt="У 4"
                      className="avatar"
                    />
                  </>
                ) : (
                  Array.isArray(images) &&
                  images.map((el, index) => (
                    <img
                      key={index}
                      src={`${API_URL}/uploads/manager/${el}`}
                      alt={`Участник ${index + 1}`}
                      className="avatar"
                    />
                  ))
                )}
              </div>

              <p>
                {loading
                  ? "Загрузка..."
                  : !images || images.length === 0
                    ? "4+ Участников"
                    : `${images.length}+ Участников`}
              </p>
            </div>
          </div>
          <div className="image-container">
            <img src={team} alt="Group" className="group-image" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default HomePage;
