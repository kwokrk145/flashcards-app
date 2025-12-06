import { useEffect, useState } from "react";
import { Label } from "../ui/label";
import { Textarea } from "../ui/textarea";
import { Button } from "../ui/button";
import { CardType } from "../../data/types";
import { toast } from "sonner";
import useMutationCards from "../../hooks/use-mutation-cards";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "../ui/alert-dialog";
import { $showEditCard, setShowEditCard } from "../../lib/store";
import { useStore } from "@nanostores/react";

const EditCard = ({card}: {card: CardType;}) => {
  const [cardId, setCardId] = useState("");
  const [deckId, setDeckId] = useState("");
  const [front, setFront] = useState("");
  const [back, setBack] = useState("");
  const { updateCard } = useMutationCards(deckId);
  const show = useStore($showEditCard); 

  useEffect(() => {
    if (card) {
      card.cardId !== cardId && setCardId(card.cardId);
      card.front !== front && setFront(card.front);
      card.back !== back && setBack(card.back);
      card.deckId !== deckId && setDeckId(card.deckId);
    }

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [card]);

  const cleanUp = () => {
    setFront("");
    setBack("");
    setShowEditCard(false);
  };

  const saveCard = async () => {
    if (!front || !back) {
      const errorMessage = "Please enter the content of your comment.";
      toast.error("Sorry! Comment cannot be empty! 🙁",
        { description: errorMessage }
      )
    } else {
      await updateCard(cardId, front, back);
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

  const handleTextFront = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFront(e.target.value);
    };

  
  const handleTextBack = (e: React.ChangeEvent<HTMLInputElement>) => {
        setBack(e.target.value);
    };

  const handleCancel = () => {
    cleanUp();
  };
  return (
        <AlertDialog open={show} onOpenChange={(value: boolean) => setShowEditCard(value)}>
        <AlertDialogContent>
            <AlertDialogHeader>
            <AlertDialogTitle>Edit Deck</AlertDialogTitle>
            <AlertDialogDescription className="text-gray-500">
                Edit the contents of your flashcard here.
            </AlertDialogDescription>
            </AlertDialogHeader>
            <p className="mr-3 font-semibold text-black-500">Front</p>
            <div className="flex flex-row">
                
                <input
                    className="w-full p-2 text-sm border rounded"
                    placeholder={card!.front}
                    onChange={handleTextFront}
                />
            </div>
            <p className="mr-3 font-semibold text-black-500">Back</p>
            <div className="flex flex-row">
                <input
                    className="w-full p-2 text-sm border rounded"
                    placeholder={card!.back}
                    onChange={handleTextBack}
                />
            </div>

            <AlertDialogFooter>
                <AlertDialogCancel onClick={handleCancel}>Cancel</AlertDialogCancel>
                <Button onClick={handleSave}>Save</Button>
            </AlertDialogFooter>
        </AlertDialogContent>
        </AlertDialog>
    );

//   return (
//     <form className="grid w-full gap-1.5 p-4 border-b">
//       <Label htmlFor="content">Edit your comment</Label>
//       <Textarea
//         id="content"
//         placeholder="Type your comment here."
//         value={front}
//         onKeyDown={handleSaveOnEnter}
//         onChange={(e) => setFront(e.target.value)}
//       />
//       <Textarea
//         id="content"
//         placeholder="Type your comment here."
//         value={back}
//         onKeyDown={handleSaveOnEnter}
//         onChange={(e) => setBack(e.target.value)}
//       />
//       <div className="flex justify-end gap-3">
//         <Button type="reset" variant={"secondary"} onClick={handleCancel}>
//           Cancel
//         </Button>
//         <Button type="submit" onClick={handleSave}>
//           Save
//         </Button>
//       </div>
//     </form>
//   );
};

export default EditCard;