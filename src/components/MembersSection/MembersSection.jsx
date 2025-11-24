import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import MemberCard from "../MemberCard/MemberCard";
import "./MembersSection.css";

function MembersSection({ title, members, emptyMessage, isTopSection }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      className="members-section-container"
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{ duration: 0.6 }}
    >
      <h2 className="section-title">{title}</h2>

      {members.length === 0 ? (
        <p className="empty-message">{emptyMessage}</p>
      ) : (
        <div className={`members-grid ${isTopSection ? "top-members" : ""}`}>
          {members.map((member, index) => (
            <motion.div
              key={member.id}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <MemberCard obj={member} isTopMember={isTopSection} />
            </motion.div>
          ))}
        </div>
      )}
    </motion.div>
  );
}

export default MembersSection;