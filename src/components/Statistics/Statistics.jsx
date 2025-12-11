import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { apiService } from "../../services/api";
import "./Statistics.css";

function Statistics({ stats }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  // stats = [
  //   { number: "150+", label: "Участников" },
  //   { number: "45+", label: "Проектов" },
  //   { number: "20+", label: "Мероприятий в год" },
  //   { number: "80+", label: "Публикаций" },
  // ];

  console.log("Statistics stats prop:", typeof(stats));

  return (
    <motion.div
      ref={ref}
      className="statistics-section"
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{ duration: 0.6 }}
    >
    {/* TODO: */}
      {/* <div className="statistics-grid"> */}
      {/*   {stats.map((stat, index) => ( */}
      {/*     <motion.div */}
      {/*       key={index} */}
      {/*       className="stat-card" */}
      {/*       initial={{ opacity: 0, y: 30 }} */}
      {/*       animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }} */}
      {/*       transition={{ duration: 0.6, delay: index * 0.1 }} */}
      {/*     > */}
      {/*       <h3 className="stat-number">{stat.number}</h3> */}
      {/*       <p className="stat-label">{stat.label}</p> */}
      {/*     </motion.div> */}
      {/*   ))} */}
      {/* </div> */}
      <div className="statistics-grid">
        {Object.keys(stats).map((stat, index) => (
          <motion.div
            key={index}
            className="stat-card"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
          >
            <h3 className="stat-number">{stats[stat]}+</h3>
            <p className="stat-label">{stat}</p>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}

export default Statistics;
