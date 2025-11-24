import { useEffect, useState, useMemo } from "react";
import { motion } from "framer-motion";
import { apiService } from "../../services/api";
import Search from "../../components/Search/Search";
import Filters from "../../components/Filters/Filters";
import MembersSection from "../../components/MembersSection/MembersSection";
import CallToAction from "../../components/CallToAction/CallToAction";
import "./Members.css";

function MembersPage() {
  const [membersdata, setMembersData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [filters, setFilters] = useState({
    role: "Все",
    direction: "Все направления",
  });

  const configMembersFilters = {
    buttonsFilters: [
      {
        key: "role",
        label: "Роль",
        options: [
          { value: "Все", label: "Все" },
          { value: "Руководитель", label: "Руководитель" },
          { value: "Участник", label: "Участник" },
        ],
      },
      {
        key: "direction",
        label: "Направление",
        options: [
          { value: "Все направления", label: "Все направления" },
          { value: "Разработка ПО", label: "Разработка ПО" },
          { value: "Научные исследования", label: "Научные исследования" },
          { value: "Дизайн", label: "Дизайн" },
          { value: "Маркетинг", label: "Маркетинг" },
        ],
      },
    ],
  };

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

  // Фильтрация и поиск
  const filteredMembers = useMemo(() => {
    let filtered = [...membersdata];

    // Поиск
    if (searchQuery) {
      filtered = filtered.filter((member) =>
        member.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Фильтр по роли
    if (filters.role !== "Все") {
      filtered = filtered.filter((member) => member.role === filters.role);
    }

    // Фильтр по направлению
    if (filters.direction !== "Все направления") {
      filtered = filtered.filter(
        (member) => member.direction === filters.direction
      );
    }

    return filtered;
  }, [membersdata, searchQuery, filters]);

  // Разделение на топ участников и обычных
  const topMembers = useMemo(() => {
    return filteredMembers
      .filter((member) => member.isTop || member.role === "Руководитель")
      .slice(0, 6);
  }, [filteredMembers]);

  const regularMembers = useMemo(() => {
    return filteredMembers.filter(
      (member) => !member.isTop && member.role !== "Руководитель"
    );
  }, [filteredMembers]);

  return (
    <motion.div
      className="members-page"
      initial="initial"
      animate="in"
      exit="out"
      variants={pageVariants}
      transition={pageTransition}
    >
      <div className="content">
        <div className="members-header">
          <h1>Команда СНС УлГТУ</h1>
          <p className="members-description">
            Познакомься с активными участниками нашего сообщества — студентами,
            которые создают проекты, организуют мероприятия и двигают науку
            вперед
          </p>
        </div>

        {loading ? (
          <div className="loading">
            <p>Загрузка участников...</p>
          </div>
        ) : (
          <>
            <Search
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
              totalCount={filteredMembers.length}
              placeholder="Поиск по имени..."
              counterLabel="Всего участников:"
            />

            <Filters
              config={configMembersFilters}
              filters={filters}
              setFilters={setFilters}
            />

            {topMembers.length > 0 && (
              <MembersSection
                title="Топ участники"
                members={topMembers}
                emptyMessage=""
                isTopSection={true}
              />
            )}

            <MembersSection
              title="Участники"
              members={regularMembers}
              emptyMessage="Участники не найдены"
              isTopSection={false}
            />

            <CallToAction />
          </>
        )}
      </div>
    </motion.div>
  );
}

export default MembersPage;