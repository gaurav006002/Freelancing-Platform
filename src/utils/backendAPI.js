import axios from "axios";

// Example function to fetch test data from the backend
export const fetchTestData = async () => {
  const response = await axios.get("/api/test");
  return response.data;
};