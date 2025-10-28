import { useEffect, useState } from "react";
import MemberCard from "../../components/MemberCard/MemberCard";
import { apiService } from "../../services/api";
import "./Members.css";

function MembersPage() {
  const [membersdata, setMembersData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchMembers() {
      try {
        const response = await apiService.getMembers();

        console.log(response.data);
        setMembersData(response.data);
      } catch (err) {
        console.error("Ошибка загрузки данных:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchMembers();
  }, []);

  const sampleMember = {
    name: "Кирилл Долгов",
    position: "Программный директор Точки Кипения УлГТУ",
    photo: "/images/members/ivanov.jpg",
    email: "ivanov@example.com",
    tg: "ivanov_sno",
    vk: "https://vk.com/ivanov_sno",
    about:
      "Студент 3 курса факультета информационных систем и технологий. Область научных интересов: искусственный интеллект и машинное обучение. Активно участвует в организации научных мероприятий и хакатонов.",
    director_projects: [
      {
        id: "event-1",
        title: "Научная-популярная игра «Извилина»",
        date: "16 октября 2023",
      },
      {
        id: "event-2",
        title: 'Хакатон "AI Challenge"',
        date: "5 марта 2023",
      },
    ],
    manager_projects: [
      {
        id: "event-3",
        title: "Воркшоп по машинному обучению",
        date: "12 ноября 2023",
      },
    ],
  };

  return (
    <div className="members-page">
      <div className="content">
        <h1>Команда СНС УлГТУ</h1>

        <div className="members-container">
          {loading ? (
            <p>Загрузка...</p>
          ) : membersdata && membersdata.length > 0 ? (
            Array.isArray(membersdata) &&
            membersdata.map((o) => {
              return <MemberCard key={o.id} obj={o} />;
            })
          ) : (
            <>
              <MemberCard obj={sampleMember} />
              <MemberCard obj={sampleMember} />
              <MemberCard obj={sampleMember} />
              <MemberCard obj={sampleMember} />
              <MemberCard obj={sampleMember} />
              <MemberCard obj={sampleMember} />
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default MembersPage;
