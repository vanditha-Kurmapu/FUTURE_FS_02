import axios from "axios";

const API =
  "http://localhost:5000/api/leads";

export const getLeads = () =>
  axios.get(API);

export const createLead = (
  data
) => axios.post(API, data);

export const updateLead = (
  id,
  data
) =>
  axios.put(
    `${API}/${id}`,
    data
  );

export const addNote = (
  id,
  data
) =>
  axios.post(
    `${API}/${id}/notes`,
    data
  );

export const deleteLead = (
  id
) =>
  axios.delete(
    `${API}/${id}`
  );