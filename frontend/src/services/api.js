import axios from "axios";

const api = axios.create({
    baseURL: "https://mk-cloud-production-d5a58306.up.railway.app"
});
export default api;
