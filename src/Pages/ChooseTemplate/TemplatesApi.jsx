import axiosInstance from "../../utils/axiosinstance";
import { baseUrl,listTemplates } from "../../utils/constants";

const fetchTemplates = async (setTemplates, setError, setLoading) => {
    try {
      const response = await axiosInstance.get(`${baseUrl+listTemplates}`);
      setTemplates(response.data);
    } catch (error) {
      console.error("Error fetching templates:", error);
      setError(error.message);
      if (error.response && error.response.status === 401) {
        toast.error("Session expired. Please log in again.");
      } else {
        toast.error("Failed to fetch templates.");
      }
    } finally {
      setLoading(false);
    }
  };

  export default fetchTemplates