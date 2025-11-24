import { motion } from "framer-motion";
import { Search } from "lucide-react";
import "./Search.css";

function EventsSearch({ searchQuery, setSearchQuery, totalCount, placeholder, counterLabel }) {
  return (
    <motion.div
      className="search"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="search-container">
        <input
          type="text"
          placeholder={placeholder}
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="search-input"
        />
        <span className="search-icon"><Search /></span>
      </div>
      <div className="counter">
        <span className="counter-label">{counterLabel}</span>
        <span className="counter-value">{totalCount}</span>
      </div>
    </motion.div>
  );
}

export default EventsSearch;