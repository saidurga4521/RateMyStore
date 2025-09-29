import { axiosBaseInstance } from "../axios/instance.js";
import endpoints from "./endpoints";

export const login = (payload) =>
  axiosBaseInstance.post(endpoints.USER_LOGIN, payload);
export const signup = (payload) =>
  axiosBaseInstance.post(endpoints.USER_SIGNUP, payload);
export const getAllUsers = () => axiosBaseInstance.get(endpoints.GET_USERS);
export const addUser = (payload) =>
  axiosBaseInstance.post(endpoints.ADD_USER, payload);
export const getStats = () => axiosBaseInstance.get(endpoints.GET_STATS);
export const updatePassword = (payload) =>
  axiosBaseInstance.put(endpoints.UPDATE_PASSWORD, payload);
