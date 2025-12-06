export interface DeckType {
    "id": string;
    "title": string;
    "numberOfCards": number;
    "date": string;
}

export interface CardType {
    "cardId": string;
    "deckId": string;
    "front": string;
    "back": string;
    "date": string;

}


export type UserType = {
    id: string;
    name: string;
    username: string;
}