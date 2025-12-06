import { toast } from "sonner";
import { createCard, deleteCard, editCard, SessionExpiredError } from "../data/api";
import { addCard, removeCard, updateCardContent, changeCardCount } from "../lib/store";

function useMutationCards(deckId: string) {
  const deleteCardById = async (cardId: string) => {
    try {
      await deleteCard(deckId, cardId);
      removeCard(cardId);
      changeCardCount(deckId, -1);
    } catch (error) {
      if (error instanceof SessionExpiredError) return;
      const errorMessage =
        (error as Error).message ?? "Please try again later!";
      toast.error("Sorry! There was an error deleting the deck",
        { description: errorMessage }
      )
    }
  };

  const addNewCard = async (front: string, back: string) => {
    try {
      const newCard = await createCard(deckId, front, back);
      addCard(newCard);
      changeCardCount(deckId, +1);
    } catch (error) {
      if (error instanceof SessionExpiredError) return;
      const errorMessage =
        (error as Error).message ?? "Please try again later!";
      toast.error("Sorry! There was an error creating a card",
        { description: errorMessage }
      )
    }
  };

  const updateCard = async (cardId: string, front: string, back: string) => {
    try {
      const updatedCard = await editCard(deckId, cardId, front, back);
      updateCardContent(updatedCard.cardId, updatedCard.front, updatedCard.back);
    } catch (error) {
      if (error instanceof SessionExpiredError) return;
      const errorMessage =
        (error as Error).message ?? "Please try again later!";
      toast.error("Sorry! There was an error updating the card",
        { description: errorMessage }
      )
    }
  };

  return {
    deleteCardById,
    addNewCard,
    updateCard
  };
}

export default useMutationCards;