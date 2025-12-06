import { addDeck, deleteDeck, editDeck } from "../data/api";
import { createDeck, removeDeck, updateDeckTitle } from "../lib/store";
import { toast } from "sonner";

function useMutationDecks() {
  const deleteDeckById = async (deckId: string) => {
    try {
      await deleteDeck(deckId);
      removeDeck(deckId);
    } catch (error) {
      const errorMessage =
        (error as Error).message ?? "Please try again later!";
      toast.error("Sorry! There was an error deleting the deck",
        { description: errorMessage }
      )
    }
  };

  const addNewDeck = async (title: string) => {
    try {
      if (!title) {
        throw new Error("Title cannot be empty!");
      }
      const newDeck = await addDeck(title);
      createDeck(newDeck);
    } catch (error) {
      const errorMessage =
        (error as Error).message ?? "Please try again later!";
      toast.error("Sorry! There was an error creating the deck",
        { description: errorMessage }
      )
    }
  };

  const updateDeck = async (postId: string, title: string) => {
    try {
      if (!title) {
        throw new Error("Title cannot be empty!");
      }
      const updatedTitle = await editDeck(postId, title);
      updateDeckTitle(updatedTitle.id, updatedTitle.title);
    } catch (error) {
      const errorMessage =
        (error as Error).message ?? "Please try again later!";
      toast.error("Sorry! There was an error updating the deck",
        { description: errorMessage }
      )
    }
  };

  return {
    deleteDeckById,
    addNewDeck,
    updateDeck,
  };
}

export default useMutationDecks;