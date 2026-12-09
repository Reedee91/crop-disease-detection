import axios from "axios";

const api = axios.create({
  baseURL: "https://finishing-sociology-jeremy-think.trycloudflare.com/api/",
});

export default api;