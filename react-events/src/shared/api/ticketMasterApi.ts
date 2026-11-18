import Axios from "axios";

// Nieuwe ticket Master Axios instantie aanmaken

export const ticketMasterApi = Axios.create({
  baseURL: "https://app.ticketmaster.com/discovery/v2/",
  params: {
    apikey: import.meta.env.VITE_TMAPI_KEY,
    countryCode: "BE",
  },
});
