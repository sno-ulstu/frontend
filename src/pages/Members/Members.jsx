import { useEffect, useState, useMemo } from "react";
import { motion } from "framer-motion";
import { apiService } from "../../services/api";
import Search from "../../components/Search/Search";
import Filters from "../../components/Filters/Filters";
import MembersSection from "../../components/MembersSection/MembersSection";
import CallToAction from "../../components/CallToAction/CallToAction";
import "./Members.css";

function MembersPage() {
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

  const configMembersFilters = {
    buttonsFilters: [
      {
        key: "position",
        label: "Роль",
        options: [
          { value: "Все", label: "Все" },
          { value: "LEADER", label: "Организатор" },
          { value: "PARTICIPANT", label: "Участник" },
        ],
      },
      // {
      //   key: "direction",
      //   label: "Направление",
      //   options: [
      //     { value: "Все направления", label: "Все направления" },
      //     { value: "Разработка ПО", label: "Разработка ПО" },
      //     { value: "Научные исследования", label: "Научные исследования" },
      //     { value: "Дизайн", label: "Дизайн" },
      //     { value: "Маркетинг", label: "Маркетинг" },
      //   ],
      // },
    ],
  };

  const defaultHeaderText = "Команда СНС УлГТУ";
  const defaultHeaderDescription =
    "Познакомься с активными участниками нашего сообщества — студентами, \
     которые создают проекты, организуют мероприятия и двигают науку вперед";

  const [pageContent, setPageContent] = useState(null);
  const [fullPageContent, setFullPageContent] = useState(null);
  const [membersdata, setMembersData] = useState([]);

  const [loadingContent, setLoadingContent] = useState(true);
  const [loadingFullContent, setLoadingFullContent] = useState(true);
  const [loadingMembers, setLoadingMembers] = useState(true);

  const [searchQuery, setSearchQuery] = useState("");
  const [filters, setFilters] = useState({
    position: "Все",
    direction: "Все направления",
  });

  useEffect(() => {
    async function fetchMembers() {
      try {
        const response = await apiService.getMembers();
        console.log(response.data);
        setMembersData(response.data);
      } catch (err) {
        console.error("Ошибка загрузки данных:", err);
      } finally {
        setLoadingMembers(false);
      }
    }
    fetchMembers();
  }, []);

  useEffect(() => {
    async function fetchContent() {
      try {
        const response = await apiService.getPageContent("manager");
        setPageContent(response.data);
      } catch (error) {
        console.error("Ошибка загрузки контента страницы участников:", error);
      } finally {
        setLoadingContent(false);
      }
    }
    fetchContent();
  }, []);

  useEffect(() => {
    async function fetchFullContent() {
      try {
        const response = await apiService.getPageContentFull("members");
        setFullPageContent(response.data);
      } catch (error) {
        console.error(
          "Ошибка загрузки полного контента страницы участников:",
          error,
        );
      } finally {
        setLoadingFullContent(false);
      }
    }
    fetchFullContent();
  }, []);

  const filteredMembers = useMemo(() => {
    let filtered = [...membersdata];

    if (searchQuery) {
      filtered = filtered.filter((member) =>
        member.name.toLowerCase().includes(searchQuery.toLowerCase()),
      );
    }

    if (filters.position !== "Все") {
      filtered = filtered.filter((member) => member.position === filters.position);
    }

    if (filters.direction !== "Все направления") {
      filtered = filtered.filter(
        (member) => member.direction === filters.direction,
      );
    }

    return filtered;
  }, [membersdata, searchQuery, filters]);

  const topMembers = useMemo(() => {
    return filteredMembers
      .filter((member) => member.isTop || member.role === "Руководитель")
      .slice(0, 6);
  }, [filteredMembers]);

  const regularMembers = useMemo(() => {
    return filteredMembers.filter(
      (member) => !member.isTop && member.role !== "Руководитель",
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
        {loadingContent ? (
          <div className="loading">
            <p>Загрузка контента страницы...</p>
          </div>
        ) : (
          <>
            <div className="members-header">
              <h1>{pageContent?.title || defaultHeaderText}</h1>
              <p className="members-description">
                {pageContent?.description || defaultHeaderDescription}
              </p>
            </div>

            {loadingMembers ? (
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
          </>
        )}
      </div>
    </motion.div>
  );
}

export default MembersPage;
