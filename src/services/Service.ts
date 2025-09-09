import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:4000/",
});

export const find = async (url: string, setData: Function) => {
  const response = await api.get(url);
  setData(response.data);
};

export const create = async (url: string, data: object, setData: Function) => {
  const response = await api.post(url, data);
  setData(response.data);
};

export const update = async (url: string, data: object, setData: Function) => {
  const response = await api.put(url, data);
  setData(response.data);
};

export const remove = async (url: string) => {
  await api.delete(url);
};
