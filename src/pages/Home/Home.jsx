import "./Home.css";
import { useState, useEffect, use } from "react";
import { apiService } from "../../services/api";
import { getPhotoUrl } from "../../services/utils";
import { API_URL } from "../../config/api";
import { motion } from "framer-motion";
import Statistics from "../../components/Statistics/Statistics";
import Activities from "../../components/Activities/Activities";
import CallToAction from "../../components/CallToAction/CallToAction";
import WhoShouldJoin from "../../components/WhoShouldJoin/WhoShouldJoin";

function HomePage() {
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

  const defaultHeaderText = "Студенческое научное сообщество УлГТУ";
  const defaultHeaderDescription =
    "Наше сообщество призвано объединить студентов Университета, \
     желающих участвовать в научно-исследовательской, \
     практической и проектной работе";

  const [content, setContent] = useState(null);
  const [fullContent, setFullContent] = useState(null);

  const [membersAvatars, setMembersAvatars] = useState([]);

  const [socialLinks, setSocialLinks] = useState([]);
  const [stats, setStats] = useState([]);
  const [activitiesData, setActivitiesData] = useState([]);
  const [targetAudience, setTargetAudience] = useState([]);

  const [loadingContent, setLoadingContent] = useState(true);
  const [loadingFullContent, setLoadingFullContent] = useState(true);
  const [loadingSocialLinks, setLoadingSocialLinks] = useState(true);

  const [loadingMembersImages, setLoadingMembersImages] = useState(true);

  const [loadingStats, setLoadingStats] = useState(true);
  const [loadingActivities, setLoadingActivities] = useState(true);
  const [loadingTargetAudience, setLoadingTargetAudience] = useState(true);

  useEffect(() => {
    async function fetchContent() {
      try {
        const response = await apiService.getPageContent("main");
        setContent(response.data);
      } catch (error) {
        console.error("Ошибка загрузки контента главной страницы:", error);
      } finally {
        setLoadingContent(false);
      }
    }
    fetchContent();
  }, []);

  useEffect(() => {
    async function fetchFullContent() {
      try {
        const response = await apiService.getPageContentFull("main");
        setFullContent(response.data);
        console.log(response.data);
      } catch (error) {
        console.error(
          "Ошибка загрузки полного контента главной страницы:",
          error,
        );
      }
      finally {
        setLoadingFullContent(false);
      }
    }
    fetchFullContent();
  }, []);

  useEffect(() => {
    async function fetchSocialLinks() {
      try {
        const response = await apiService.getSocialLinks();
        setSocialLinks(response.data);
        console.log(response.data);
      } catch (error) {
        console.error("Ошибка загрузки социальных ссылок:", error);
      } finally {
        setLoadingSocialLinks(false);
      }
    }
    fetchSocialLinks();
  }, []);

  useEffect(() => {
    async function fetchMembersImages() {
      try {
        const response = await apiService.getMembersAvatars(3);
        setMembersAvatars(response.data);
        console.log("Avatars response:", response.data);
      } catch (error) {
        console.error("Ошибка загрузки аватаров участников:", error);
      } finally {
        setLoadingMembersImages(false);
      }
    }
    fetchMembersImages();
  }, []);
  // useEffect(() => {
  //   async function fetchMembersImages() {
  //     try {
  //       const [avatarsRes, countRes] = await Promise.all([
  //         apiService.getMembersAvatars(3),
  //         apiService.getMembersCount(),
  //       ]);

  //       console.log("avatarsRes:", avatarsRes.data);
  //       console.log("countRes:", countRes.data);
  //       setMembersAvatars(avatarsRes.data);
  //       setMembersCount(countRes.data);
  //     } catch (error) {
  //       console.error("Ошибка загрузки данных:", error);
  //     } finally {
  //       setLoadingMembersData(false);
  //     }
  //   }
  //   fetchMembersImages();
  // }, []);

  useEffect(() => {
    async function fetchStats() {
      try {
        const response = await apiService.getStatistics();
        setStats(response.data);
        console.log(response.data);
      } catch (error) {
        console.error("Ошибка загрузки статистики:", error);
      } finally {
        setLoadingStats(false);
      }
    }
    fetchStats();
  }, []);

  useEffect(() => {
    async function fetchActivitiesData() {
      try {
        const response = await apiService.getActivities();
        setActivitiesData(response.data);
        console.log(response.data);
      } catch (error) {
        console.error("Ошибка загрузки данных о деятельности:", error);
      } finally {
        setLoadingActivities(false);
      }
    }
    fetchActivitiesData();
  }, []);

  useEffect(() => {
    async function fetchTargetAudience() {
      try {
        const response = await apiService.getTargetAudience();
        setTargetAudience(response.data);
        console.log(response.data);
      } catch (error) {
        console.error("Ошибка загрузки данных о целевой аудитории:", error);
      } finally {
        setLoadingTargetAudience(false);
      }
    }
    fetchTargetAudience();
  }, []);

  const SocialLinks = () => {
    if (loadingSocialLinks) {
      return <SocialLinksSkeleton />;
    }

    return (
      <ul className="social-links">
        {Array.isArray(socialLinks) &&
          socialLinks.map((link, index) => (
            <li key={index}>
              <a href={link.link} target="_blank" rel="noopener noreferrer">
                <img src={getPhotoUrl(link.photo, "social")} alt={link.name} className="social-icon" />
                <span className="social-text">{`Мы в ${link.name}`}</span>
              </a>
            </li>
          ))}
      </ul>
    );
  };

  const SocialLinksSkeleton = () => {
    return (
      <ul className="social-links">
        <li>
          <div className="social-icon skeleton" />
          <div className="social-text skeleton" />
        </li>
        <li>
          <div className="social-icon skeleton" />
          <div className="social-text skeleton" />
        </li>
      </ul>
    );
  };

  const MembersSection = () => {
    if (loadingMembersImages) {
      return <MembersSectionSkeleton />;
    }

    return (
      <div className="members-section">
        <div className="avatars">
          {Array.isArray(membersAvatars) &&
            membersAvatars.map((el, index) => (
              <img
                key={index}
                src={getPhotoUrl(el, "manager")}
                alt={`Участник ${index + 1}`}
                className="avatar"
              />
            ))}
        </div>

        <p>{stats["Участников"]}+ Участников</p>
      </div>
    );
  };

  const MembersSectionSkeleton = () => {
    return (
      <div className="members-section">
        <div className="avatars">
          <div className="avatar placeholder" />
          <div className="avatar placeholder" />
          <div className="avatar placeholder" />
        </div>

        <p>Загрузка...</p>
      </div>
    );
  };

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
            {content && !loadingContent ? (
              <>
                <h1>{content.title || defaultHeaderText}</h1>
                <p>{content.description || defaultHeaderDescription}</p>
                <SocialLinks />
                <MembersSection />
              </>
            ) : (
              <>
                <h1>Загрузка...</h1>
                <p>Пожалуйста, подождите</p>
              </>
            )}
          </div>
          <div className="image-container">
            <img
              src={content?.photo ? getPhotoUrl(content.photo, "page") : ''} 
              alt="Main image"
              className="group-image"
            />
          </div>
        </div>
        {loadingStats ? (
          <p>Загрузка статистики...</p>
        ) : !stats ? (
          <p>Статистика недоступна</p>
        ) : (
          <Statistics stats={stats} />
        )}
        { 
          loadingActivities ? (<p>Загрузка...</p>
          ) : !activitiesData || !Array.isArray(activitiesData) || activitiesData.length === 0 ? (
            <p>Данные о деятельности недоступны</p>
          ) : (
            <Activities activities={activitiesData} />
          )
        }
        {
          loadingTargetAudience ? (<p>Загрузка...</p>
          ) : !targetAudience || !Array.isArray(targetAudience) || targetAudience.length === 0 ? (
            <p>Данные о целевой аудитории недоступны</p>
          ) : (
            <WhoShouldJoin targetAudience={targetAudience} />
          )
        }
        <CallToAction
          links={{
            join: content
              ? content.joinLink ?? "https://vk.com/sno_ulstu"
              : "https://vk.com/sno_ulstu",
            learnMore: content ? content.learnMoreLink ?? null : null,
          }}
        />
      </div>
    </motion.div>
  );
}

export default HomePage;
