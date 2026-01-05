import { data } from "react-router-dom";
import axiosInstance from "./axioInstance";

export const login = async (userName?: string, password?: string) => {
  const reponse = await axiosInstance.post(
    "https://localhost:7135/api/TblGenUserAccounts/login",
    {
      userName,
      password,
    }
  );
  // localStorage.setItem("token", reponse.data.token);
  console.log(reponse.data, "login response");

  const { token, roles, userName: name } = reponse.data;

  localStorage.setItem("token", token);
  localStorage.setItem(
    "roles",
    JSON.stringify(reponse.data.usaRole.map((r: string) => r.toLowerCase()))
  );
  localStorage.setItem("userName", name);
  return reponse.data;
};

export const logout = () => {
  localStorage.removeItem("token");
};
