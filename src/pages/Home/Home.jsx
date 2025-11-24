import "./Home.css";
import { useState, useEffect, use } from "react";
import { apiService } from "../../services/api";
import { API_URL } from "../../config/api";
import { motion } from "framer-motion";
import Statistics from "../../components/Statistics/Statistics";
import Activities from "../../components/Activities/Activities";
import CallToAction from "../../components/CallToAction/CallToAction";
import WhoShouldJoin from "../../components/WhoShouldJoin/WhoShouldJoin";
import team from "../../assets/team.svg";
import vk from "../../assets/vk.svg";
import tg from "../../assets/tg.svg";

function HomePage() {

  const pageVariants = {
    initial: { opacity: 0, x: "-100vw" },
    in: { opacity: 1, x: 0 },
    out: { opacity: 0, x: "100vw" },
  };

  const pageTransition = {
    type: "tween",
    ease: "easeInOut",
    duration: 0.6
  };

  const [images, setImages] = useState([]);
  const [content, setContent] = useState(null);
  const [stats, setStats] = useState([]);
  const [activitiesData, setActivitiesData] = useState([]);
  const [targetAudience, setTargetAudience] = useState([]);

  const [loadingImages, setLoadingImages] = useState(true);
  const [loadingContent, setLoadingContent] = useState(true);
  const [loadingStats, setLoadingStats] = useState(true);
  const [loadingActivities, setLoadingActivities] = useState(true);
  const [loadingTargetAudience, setLoadingTargetAudience] = useState(true);

  useEffect(() => {
    async function fetchImages() {
      try {
        const response = await apiService.getMembersImages();

        console.log(response.data);
        setImages(response.data);
      } catch (error) {
        console.error("Ошибка загрузки данных:", error);
      } finally {
        setLoadingImages(false);
      }
    }
    fetchImages();
  }, []);

  // useEffect(() => {
  //   async function fetchContent() {
  //     try {
  //       const response = await apiService.homePageContent();
  //       setContent(response.data);
  //     } catch (error) {
  //       console.error("Ошибка загрузки контента главной страницы:", error);
  //     } finally {
  //       setLoadingContent(false);
  //     }
  //   }
  //   fetchContent();
  // }, []);

  // useEffect(() => {
  //   async function fetchStats() {
  //     try {
  //       const response = await apiService.getStatistics();
  //       setStats(response.data);
  //       console.log(response.data);
  //     } catch (error) {
  //       console.error("Ошибка загрузки статистики:", error);
  //     }
  //     finally {
  //       setLoadingStats(false);
  //     }
  //   }
  //   fetchStats();
  // }, []);

  // useEffect(() => {
  //   async function fetchActivitiesData() {
  //     try {
  //       const response = await apiService.getActivities();
  //       setActivitiesData(response.data);
  //       console.log(response.data);
  //     }
  //     catch (error) {
  //       console.error("Ошибка загрузки данных о деятельности:", error);
  //     }
  //     finally {
  //       setLoadingActivities(false);
  //     }
  //   }
  //   fetchActivitiesData();
  // }, []);

  // useEffect(() => {
  //   async function fetchTargetAudience() {
  //     try {
  //       const response = await apiService.getTargetAudience();
  //       setTargetAudience(response.data);
  //       console.log(response.data);
  //     }
  //     catch (error) {
  //       console.error("Ошибка загрузки данных о целевой аудитории:", error);
  //     }
  //     finally {
  //       setLoadingTargetAudience(false);
  //     }
  //   }
  //   fetchTargetAudience();
  // }, []);

  return (
    <motion.div
      className="home-page"
      initial="initial"
      animate="in"
      exit="out"
      variants={pageVariants}
      transition={pageTransition}
    >
      <div className="content">
        <div className="info-block">
          <div className="info">
            {/* { content && !loadingContent ? (
              <>
                <h1>{content.title}</h1>
                <p>{content.description}</p>
                <ul className="social-links">
                  <li>
                    <a
                      href={content.vkLink}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <img src={content.vkIconUrl} alt="VK" className="social-icon" />
                      <span className="social-text">Мы в VK</span>
                    </a>
                  </li>
                  <li>
                    <a
                      href={content.telegramLink}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <img src={content.telegramIconUrl} alt="Telegram" className="social-icon" />
                      <span className="social-text">Мы в Telegram</span>
                    </a>
                  </li>
                </ul>

                <div className="members-section">
                  <div className="avatars">
                    {loadingImages || !images || images.length === 0 ? (
                      <>
                        <div className="avatar placeholder" />
                        <div className="avatar placeholder" />
                        <div className="avatar placeholder" />
                        <div className="avatar placeholder" />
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
                    {loadingImages
                      ? "Загрузка..."
                      : !images || images.length === 0
                        ? "0 Участников"
                        : `${images.length}+ Участников`}
                  </p>
                </div>

                <div className="image-container">
                  <img src={content.mainImageUrl} alt="Group" className="group-image" />
                </div>
              </>
            ) : (
              <>
                <h1>Загрузка...</h1>
                <p>Пожалуйста, подождите</p>
              </>
            ) } */}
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
                {loadingImages || !images || images.length === 0 ? (
                  <>
                    <div className="avatar placeholder" />
                    <div className="avatar placeholder" />
                    <div className="avatar placeholder" />
                    <div className="avatar placeholder" />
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
                {loadingImages
                  ? "Загрузка..."
                  : !images || images.length === 0
                    ? "0 Участников"
                    : `${images.length}+ Участников`}
              </p>
            </div>
          </div>
          <div className="image-container">
            <img src={team} alt="Group" className="group-image" />
          </div>
        </div>
        {/* {
          loadingStats ? (<p>Загрузка статистики...</p>
          ) : !stats || !Array.isArray(stats) || stats.length === 0 ? (
            <p>Статистика недоступна</p>
          ) : (
            <Statistics stats={stats} />
          )
        } */}
        <Statistics />
        {/* { 
          loadingActivities ? (<p>Загрузка...</p>
          ) : !activitiesData || !Array.isArray(activitiesData) || activitiesData.length === 0 ? (
            <p>Данные о деятельности недоступны</p>
          ) : (
            <Activities activities={activitiesData} />
          )
        } */}
        <Activities />
        {/* <CallToAction
          links={{
            join: content ? content.joinLink : null,
            learnMore: content ? content.learnMoreLink : null,
          }}
        /> */}
        <CallToAction />
        {/* {
          loadingTargetAudience ? (<p>Загрузка...</p>
          ) : !targetAudience || !Array.isArray(targetAudience) || targetAudience.length === 0 ? (
            <p>Данные о целевой аудитории недоступны</p>
          ) : (
            <WhoShouldJoin targetAudience={targetAudience} />
          )
        } */}
        <WhoShouldJoin />
      </div>
    </motion.div>
  );
}

export default HomePage;
