import { API_URL } from "../config/api";

const getPhotoUrl = (photoSrc, subfolder) => {
  if (!photoSrc) return "/images/default-avatar.jpg";
  if (photoSrc.startsWith("http") || photoSrc.startsWith("data:")) {
    return photoSrc;
  }
  return `${API_URL}/uploads/${subfolder}/${photoSrc}`;
};

export { getPhotoUrl };