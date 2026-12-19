import { getRepositories } from "@/repositories";

/**
 * Service layer wrapping repositories.
 * Future FastAPI, Redis caching, or Gemini orchestration hooks belong here.
 */
export const services = {
  get user() {
    return getRepositories().user;
  },
  get tasks() {
    return getRepositories().tasks;
  },
  get events() {
    return getRepositories().events;
  },
  get notes() {
    return getRepositories().notes;
  },
  get habits() {
    return getRepositories().habits;
  },
  get habitLogs() {
    return getRepositories().habitLogs;
  },
  get goals() {
    return getRepositories().goals;
  },
  get academics() {
    return getRepositories().academics;
  },
  get internships() {
    return getRepositories().internships;
  },
  get projects() {
    return getRepositories().projects;
  },
  get learning() {
    return getRepositories().learning;
  },
  get focusSessions() {
    return getRepositories().focusSessions;
  },
  get notifications() {
    return getRepositories().notifications;
  },
  get aiPlans() {
    return getRepositories().aiPlans;
  },
};
