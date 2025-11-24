import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect, useRef } from "react";
import { AiOutlineCalendar } from "react-icons/ai";
import { Calendar, X } from "lucide-react";
import "./Filters.css";

function Filters({ config, filters, setFilters }) {
  const [showDatePicker, setShowDatePicker] = useState(false);
  const datePickerRef = useRef(null);

  const handleFilterChange = (key, value) => {
    setFilters({ ...filters, [key]: value });
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (datePickerRef.current && !datePickerRef.current.contains(event.target)) {
        setShowDatePicker(false);
      }
    };

    if (showDatePicker) {
      document.addEventListener('mousedown', handleClickOutside);
      return () => document.removeEventListener('mousedown', handleClickOutside);
    }
  }, [showDatePicker]);

  const clearDateFilters = () => {
    const clearedFilters = { ...filters };
    config.dateFilter?.fields.forEach(field => {
      clearedFilters[field.key] = '';
    });
    setFilters(clearedFilters);
  };

  const hasDateSelected = config.dateFilter?.fields.some(
    field => filters[field.key]
  );

  return (
    <motion.div
      className="events-filters"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.1 }}
    >
      {config.buttonsFilters?.map((filter) => (
        <div key={filter.key} className="filter-group">
          <label className="filter-label">{filter.label}:</label>
          <div className="filter-buttons">
            {filter.options.map((option) => (
              <button
                key={option.value}
                className={`filter-btn ${
                  filters[filter.key] === option.value ? "active" : ""
                }`}
                onClick={() => handleFilterChange(filter.key, option.value)}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>
      ))}

      {config.dateFilter && (
        <div className="filter-group">
          <label className="filter-label">{config.dateFilter.label}:</label>
          <div className="date-filter" ref={datePickerRef}>
            <button
              className={`filter-btn date-btn ${
                hasDateSelected ? "active" : ""
              }`}
              onClick={() => setShowDatePicker(!showDatePicker)}
            >
              <Calendar size={16} />
              <span>
                {hasDateSelected
                  ? config.dateFilter.selectedText
                  : config.dateFilter.placeholder}
              </span>
            </button>

            <AnimatePresence>
              {showDatePicker && (
                <motion.div
                  className="date-picker-dropdown"
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                >
                  {config.dateFilter.fields.map((field) => (
                    <div key={field.key} className="date-input-group">
                      <label>{field.label}:</label>
                      <input
                        type="date"
                        value={filters[field.key] || ""}
                        onChange={(e) =>
                          handleFilterChange(field.key, e.target.value)
                        }
                      />
                    </div>
                  ))}
                  <button
                    className="clear-dates-btn"
                    onClick={clearDateFilters}
                  >
                    <X size={14} />
                    <span>Сбросить</span>
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      )}
    </motion.div>
  );
}

export default Filters;