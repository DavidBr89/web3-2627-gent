import type { TMEvent, TMResponse } from "../types";
import { ticketMasterApi } from "../../../shared/api/ticketMasterApi";

export const fetchEvents = async (signal?: AbortSignal) => {
  const response = await ticketMasterApi.get<TMResponse>(`events`, {
    signal,
  });
  return response.data;
};

export const fetchEventById = async (id: string) => {
  const response = await ticketMasterApi.get<TMEvent>(`events/${id}`);
  return response;
};
