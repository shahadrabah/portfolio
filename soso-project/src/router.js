import { writable } from "svelte/store";

export const currentPage = writable("home");

export function navigate(page) {
  currentPage.set(page);
}
export const routes = ["home", "about", "experience", "gallery"];

