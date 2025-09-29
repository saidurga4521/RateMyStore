import { axiosBaseInstance } from "../axios/instance.js";
import endpoints from "./endpoints";

export const getStores = () => axiosBaseInstance.get(endpoints.GET_STORES);
export const addStore = (payload) =>
  axiosBaseInstance.post(endpoints.ADD_STORE, payload);
export const getRatings = () => axiosBaseInstance.get(endpoints.GET_RATINGS);
