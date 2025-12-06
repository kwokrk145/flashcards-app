import { BASE_URL } from "../env";
import { createRouter } from "@nanostores/router";

export const $router = createRouter({
  home: `${BASE_URL}`, // Home page with a list of decks
  deck: `${BASE_URL}decks/:deckId`, // Deck page with a list of decks
  login: `${BASE_URL}login`, // Login page
  register: `${BASE_URL}register`, // Register page
});