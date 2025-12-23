import { API_URL } from "../config/api";

const getPhotoUrl = (photoSrc, subfolder) => {
  if (!photoSrc) return "/images/default-avatar.jpg";
  
  if (photoSrc.startsWith("http") || photoSrc.startsWith("data:")) {
    return photoSrc;
  }
  
  if (photoSrc.startsWith("/api/uploads/")) {
    return API_URL ? `${API_URL}${photoSrc}` : photoSrc;
  }
  
  return `${API_URL}/api/uploads/${subfolder}/${photoSrc}`;
};

const getRoleLabel = (role) => {
  const roleMap = {
    'LEADER': 'Организатор',
    'PARTICIPANT': 'Участник',
    '': 'Без роли',
  };
  return roleMap[role] || role;
};

export { getPhotoUrl, getRoleLabel };
