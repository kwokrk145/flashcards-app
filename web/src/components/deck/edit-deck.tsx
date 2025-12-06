import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "../ui/alert-dialog";

import { DeckType } from "../../data/types";
import { useState } from "react";
import { Button } from "../ui/button";
import useMutationDecks from "../../hooks/use-mutation-decks";

type EditDeckProps = {
  deck: DeckType | null;
  showEditDeck: boolean;
  setShowEditDeck: React.Dispatch<React.SetStateAction<boolean>>;
};

const EditDeck = ({ deck, showEditDeck, setShowEditDeck }: EditDeckProps) => {
    const [content, setContent] = useState("");
    const { updateDeck } = useMutationDecks();
    
    const handleTextChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setContent(e.target.value);
    };

    const handleSave = async (e: React.MouseEvent<HTMLButtonElement>) => {
        e.preventDefault();
        console.log("Save clicked");
        updateDeck(deck!.id, content);
        setContent("");
        setShowEditDeck(false);
        
    };

    const handleCancel = () => {
        setContent("");
        setShowEditDeck(false);
    };

    return (
        <AlertDialog open={showEditDeck} onOpenChange={setShowEditDeck}>
        <AlertDialogContent>
            <AlertDialogHeader>
            <AlertDialogTitle>Edit Deck</AlertDialogTitle>
            <AlertDialogDescription>
                Edit the title of your deck here.
            </AlertDialogDescription>
            </AlertDialogHeader>
            <div className="flex flex-row justify-end">
                <p className="text-black-500 mr-3 py-2">Title</p>
                <input
                    className="border rounded p-2 w-3/4 text-sm"
                    placeholder={deck!.title}
                    value={content}
                    onChange={handleTextChange}
                />
            </div>
            

            <AlertDialogFooter>
                <AlertDialogCancel onClick={handleCancel}>Cancel</AlertDialogCancel>
                <Button onClick={handleSave}>Save</Button>
            </AlertDialogFooter>
        </AlertDialogContent>
        </AlertDialog>
    );
};

export default EditDeck;