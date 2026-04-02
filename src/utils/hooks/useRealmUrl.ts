import { useLocation } from "react-router-dom";

export const useRealmUrl = () => {
  const location = useLocation();
  const realm = location.pathname.split("/")[1]; // Extract the realm from the URL

  const generatePath = (path = "") => `/${realm}${path}`; // Generate the full URL with the realm

  return { generatePath }; // Return an object containing the method
};
