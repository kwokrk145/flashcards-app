import { useState } from "react";
import { Textarea } from "../ui/textarea";
import { Button } from "../ui/button";
import { Label } from "../ui/label";
import { $showAddCard, setShowAddCard, toggleAddCard } from "../../lib/store";
import useMutationCards from "../../hooks/use-mutation-cards";
import { toast } from "sonner";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogTitle } from "../ui/alert-dialog";
import { AlertDialogFooter, AlertDialogHeader } from "../ui/alert-dialog";
import { useStore } from "@nanostores/react";

const AddCard = ({ deckId }: { deckId: string }) => {
  const [front, setFront] = useState("");
  const [back, setBack] = useState("");
  const { addNewCard } = useMutationCards(deckId);

  const show = useStore($showAddCard); 

  const cleanUp = () => {
    setFront("");
    setBack("");
    setShowAddCard(false);
  };

  const saveCard = async () => {
    if (!front || !back) {
        const errorMessage = "Please enter the front and back content of your card.";
        toast.error("Sorry! Card content cannot be empty! 🙁",
        { description: errorMessage })
    } else {
      await addNewCard(front, back);
      cleanUp();
    }
  };

  const handleSave = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    saveCard();
  };

  const handleSaveOnEnter = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      saveCard();
    }
  };

  const handleCancel = () => {
    cleanUp();
  };

  return (
    <AlertDialog open={show} onOpenChange={(v: boolean) => setShowAddCard(v)}>
        <AlertDialogContent>
            <AlertDialogHeader>
            <AlertDialogTitle>Add Card</AlertDialogTitle>
            <AlertDialogDescription className="text-gray-500">
                Create a new flashcard for this deck.
                
            </AlertDialogDescription>
            </AlertDialogHeader>
            <div className="flex flex-col justify-end">
                <p className="text-black-500 font-semibold mr-3 py-2">Front</p>
                <input
                    className="border rounded p-2 text-sm"
                    onChange={(e) => setFront(e.target.value)}
                />
                <p className="text-black-500 font-semibold mr-3 py-2">Back</p>
                <input
                    className="border rounded p-2 text-sm"
                    onChange={(e) => setBack(e.target.value)}
                />
            </div>
            

            <AlertDialogFooter>
            <AlertDialogCancel onClick={handleCancel}>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleSave}>Save</AlertDialogAction>
            </AlertDialogFooter>
        </AlertDialogContent>
    </AlertDialog>

  );
};

export default AddCard;