import { axiosBaseInstance } from "../axios/instance.js";
import endpoints from "./endpoints";

export const submitRating = (payload) =>
  axiosBaseInstance.post(endpoints.SUBMIT_RATING, payload);
