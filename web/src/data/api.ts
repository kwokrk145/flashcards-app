import { openPage } from "@nanostores/router";
import { API_URL } from "../env";
import { clearUser } from "../lib/store";
import { CardType, DeckType } from "./types";
import {$router} from "../lib/router";
import type { UserType } from "./types";



export class SessionExpiredError extends Error {
  constructor() {
    super("Session expired");
    this.name = "SessionExpiredError"
  }
}
const fetchWithAuth = async (url: string, options?: RequestInit): Promise<Response> => {
  const response = await fetch(url, {...options, credentials: "include", });
  
  if (response.status === 401) {
    clearUser();
    openPage($router, "login");
    throw new SessionExpiredError();
  }
  
  return response;
};
export const fetchDecks = async (page = 1, limit = 10, sort: "asc" | "desc" = "desc"): Promise<{data: DeckType[], meta: any}> => {
    const response = await fetchWithAuth(`${API_URL}/decks?sort=${sort}&page=${page}&limit=${limit}`, {credentials: "include"});
    if (!response.ok) {
        throw new Error(`API Request failed! Error message: ${response.status}`);
    }
    const json = await response.json();
    return { data: json.data as DeckType[], meta: json.meta};
}

export const deleteDeck = async (id: string): Promise<boolean> => {
  const response = await fetchWithAuth(`${API_URL}/decks/${id}`, { method: "DELETE", credentials: "include" });
  if (!response.ok) {
    throw new Error(`API request failed! Error message: ${response.status}`);
  }
  return true;
};

export const addDeck = async (title: string): Promise<DeckType> => {
    const response = await fetchWithAuth(`${API_URL}/decks`, {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        credentials: "include",
        body: JSON.stringify({
        title,
        numberOfCards: 0,
        }),
    });
    if (!response.ok) {
        throw new Error(`API request failed! Error message: ${response.status}`);
    }
    const { data }: {data: DeckType} = await response.json();
    return data;
}

export const editDeck = async (id: string, title: string): Promise<DeckType> => {
    const response = await fetchWithAuth(`${API_URL}/decks/${id}`, {
        method: "PATCH",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({ title }),
        credentials: "include"
    });
    if (!response.ok) {
        throw new Error(`API Request failed! Error message: ${response.status}`);
    }
    const { data }: {data: DeckType} = await response.json();
    return data;
}

export const fetchCards = async (deckId: string, page = 1, limit = 10, sort: "asc" | "desc" = "desc"): Promise<{data:CardType[],meta:any}> => {
    const response = await fetchWithAuth(`${API_URL}/decks/${deckId}/cards?sort=${sort}&page=${page}&limit=${limit}`, {credentials: "include"});
    if (!response.ok) {
        throw new Error(`API request failed! with status: ${response.status}`);
    }
    const json = await response.json();
    return {data: json.data as CardType[], meta: json.meta};
}

export const deleteCard = async (deckId: string, cardId: string,): Promise<boolean> => {
    const response = await fetchWithAuth(`${API_URL}/decks/${deckId}/cards/${cardId}`,
    {
        method: "DELETE",
        credentials: "include",
    },);
    if (!response.ok) {
        throw new Error(`API request failed! with status: ${response.status}`);
    }
    return true;
}

export const createCard = async (deckId: string, front: string, back: string): Promise<CardType> => {
    const response = await fetchWithAuth(`${API_URL}/decks/${deckId}/cards`,
        {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                front,
                back
            }),
            credentials: "include",
        }
    )
    if (!response.ok) {
        throw new Error(`API result failed! with status: ${response.status}`);
    }
    const {data}: {data: CardType} = await response.json();
    return data;
}

export const editCard = async (deckId: string, cardId: string, front: string, back: string): Promise<CardType> => {
    const response = await fetchWithAuth(`${API_URL}/decks/${deckId}/cards/${cardId}`,
        {
            method: "PATCH",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify({front, back}),
            credentials: "include",
        },
    );
    if (!response.ok) {
        throw new Error(`API request failed! with status: ${response.status}`);
    }
    const {data}: {data: CardType} = await response.json();
    return data;
}



export const signUp = async (
  name: string,
  username: string,
  password: string,
): Promise<UserType> => {
  const response = await fetch(`${API_URL}/sign-up`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, username, password }),
    credentials: "include", 
  });
  if (!response.ok) {
    let errorData: any = {};

    try {
      errorData = await response.json();
    } catch {
      throw new Error(`API failed with status ${response.status}`);
    }

    if (errorData.error?.name === "ZodError" && typeof errorData.error.message === "string") {
      const parsedIssues = JSON.parse(errorData.error.message); // <- now it's an array!
      console.log(parsedIssues);
      const messages = parsedIssues.map((issue: any) => issue.message);
      console.log(messages[0]);
      throw new Error(messages[0]);
    }

    if (errorData.message) {
      throw new Error(errorData.message);
    }

    throw new Error(`API failed with status ${response.status}`);
  }
    const { data }: { data: { user: UserType } } = await response.json();
    return data.user;
};


export const signIn = async (
  username: string,
  password: string,
): Promise<UserType> => {
  
    const response = await fetch(`${API_URL}/sign-in`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password }),
    credentials: "include", 
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    const errorMessage = errorData.message || `API request failed! with status: ${response.status}`;
    throw new Error(errorMessage);
  }
  const { data }: { data: { user: UserType } } = await response.json();
  return data.user;
};


export const signOut = async (): Promise<boolean> => {
  const response = await fetch(`${API_URL}/sign-out`, {
    method: "POST",
    credentials: "include", 
  });

  if (!response.ok) {
    throw new Error(`API request failed! with status: ${response.status}`);
  }
  return true;
};

export const validateSession = async (): Promise<UserType | null> => {
  try {
    const response = await fetchWithAuth(`${API_URL}/validate-session`, {
      method: "POST",
    });
    if (!response || !response.ok) {
      return null;
    }
    const { data }: { data: { user: UserType } } = await response.json();
    return data.user;
  } catch {
    return null;
  }
}