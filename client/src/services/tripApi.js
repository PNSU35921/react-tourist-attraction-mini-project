import axios from "axios";

async function getTrips(keywords = "") {
  const response = await axios.get(
    "http://localhost:4001/trips",
    {
      params: {
        keywords: keywords,
      },
    }
  );

  return response.data.data;
}

export default getTrips;