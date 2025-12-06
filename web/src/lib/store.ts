import { atom, map } from "nanostores";
import { DeckType, UserType } from "../data/types";
import { CardType } from "../data/types";
import { persistentMap } from "@nanostores/persistent";
 
export const $decks = atom<DeckType[]>([]);

export function setDecks(decks: DeckType[]) {
  $decks.set(decks);
}

export function createDeck(deck: DeckType) {
  $decks.set([deck, ...$decks.get()]);
}

export function removeDeck(id: string) {
  $decks.set($decks.get().filter((deck) => deck.id !== id));
}

export function updateDeckTitle(id: string, title: string) {
  $decks.set(
    $decks.get().map((deck) => {
      if (deck.id === id) {
        return { ...deck, title: title };
      }
      return deck;
    }),
  );
}

export const $cards = atom<CardType[]>([]);

export function setCards(cards: CardType[]) {
  $cards.set(cards);
}

export function addCard(card: CardType) {
  $cards.set([card, ...$cards.get()]);
}

export function removeCard(id: string) {
  $cards.set($cards.get().filter((card) => card.cardId !== id));
}

export function updateCardContent(id: string, front: string, back: string) {
  $cards.set(
    $cards.get().map((card) => {
      if (card.cardId === id) {
        return { ...card, front: front, back: back};
      }
      return card;
    }),
  );
}

export const $showAddCard = atom(false);

export const $selectedCard = atom<CardType | null>(null);

export function setSelectedCard(card: CardType | null) {
  $selectedCard.set(card);
}

export function toggleAddCard() {
  $showAddCard.set(!$showAddCard.get());
}

export function setShowAddCard(value: boolean) {
  $showAddCard.set(value);
}

export const $showEditCard = atom(false);

export function setShowEditCard(value: boolean) {
  $showEditCard.set(value);
}


export function changeCardCount(deckId: string, amount: number) {
  $decks.set(
    $decks.get().map((d) => {
      if (d.id === deckId) {
         const prevCount = d.numberOfCards;
        return {...d, numberOfCards: prevCount + amount}
      }
      return d;
    })
  )
}

const defaultUser: UserType = {
  id: "",
  name: "",
  username: "",
};
export const $user = persistentMap<UserType>("user:", defaultUser);
// export const $user = map<UserType>(defaultUser);
 
export function setUser(user: UserType) {
  $user.set(user);
}
 
export function clearUser() {
  $user.set(defaultUser);
}