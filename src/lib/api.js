import { useQuery } from "@tanstack/react-query";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const get = async (path) => {
  const res = await fetch(`${API}${path}`);
  if (!res.ok) throw new Error(`Request failed: ${res.status}`);
  return res.json();
};

const useList = (name) => useQuery({ queryKey: [name], queryFn: () => get(`/${name}`) }).data || [];

export const usePaintings = () => useList("paintings");
export const useArtists = () => useList("artists");
export const useEvents = () => useList("events");

export const sendEnquiry = async (form) => {
  const res = await fetch(`${API}/enquiries`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(Object.fromEntries(new FormData(form))),
  });
  if (!res.ok) throw new Error("Enquiry failed");
};
