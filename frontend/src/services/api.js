import axios from "axios";

const API = "http://localhost:5000/employees";

export const getEmployees = () => axios.get(API);
export const addEmployee = (data) => axios.post(API, data);
export const updateEmployee = (id, data) => axios.put(`${API}/${id}`, data);
export const deleteEmployee = (id) => axios.delete(`${API}/${id}`);
export const getEmployeeById = (id) =>
  axios.get(`http://localhost:5000/employees/${id}`);