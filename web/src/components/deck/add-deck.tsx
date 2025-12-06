import useMutationDecks from "../../hooks/use-mutation-decks";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "../ui/alert-dialog";

import { useState } from "react";


type AddDeckProps = {
  showAddDeck: boolean;
  setShowAddDeck: React.Dispatch<React.SetStateAction<boolean>>;
};

const AddDeck = ({ showAddDeck, setShowAddDeck }: AddDeckProps) => {
    const [content, setContent] = useState("");
    const { addNewDeck } = useMutationDecks();
    
    const handleTextChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setContent(e.target.value);
    };

    const handleSave = async (e: React.MouseEvent<HTMLButtonElement>) => {
        e.preventDefault();
        addNewDeck(content);
        setShowAddDeck(false);
        
    };

    const handleCancel = () => {
        setContent("");
        setShowAddDeck(false);
    };

    return (
        <AlertDialog open={showAddDeck} onOpenChange={setShowAddDeck}>
        <AlertDialogContent>
            <AlertDialogHeader>
            <AlertDialogTitle>Add Deck</AlertDialogTitle>
            <AlertDialogDescription>
                Give a title to your new deck.
            </AlertDialogDescription>
            </AlertDialogHeader>
            <div className="flex flex-row justify-end">
                <p className="text-black-500 mr-3 py-2">Title</p>
                <input
                    className="border rounded p-2 w-3/4 text-sm"
                    value={content}
                    onChange={handleTextChange}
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

export default AddDeck;