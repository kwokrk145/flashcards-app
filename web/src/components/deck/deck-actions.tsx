import { Button } from "../ui/button";
import { DeckType } from "../../data/types";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "../ui/dropdown-menu";
import { DotsVerticalIcon } from "@radix-ui/react-icons";
import useMutationDecks from "../../hooks/use-mutation-decks";
import {
  AlertDialog,
  AlertDialogTrigger,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogCancel,
  AlertDialogAction
} from "../ui/alert-dialog";


type DeckProps = {
  deck: DeckType;
  setShowEditDeck: React.Dispatch<React.SetStateAction<boolean>>;
  setSelectedDeck: React.Dispatch<React.SetStateAction<DeckType | null>>;
};

const DeckActions = ({ deck, setShowEditDeck, setSelectedDeck }: DeckProps) => {
    const { deleteDeckById } = useMutationDecks();
    const handleDelete = async () => {
        deleteDeckById(deck.id);
    }
    return (
      <div>
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant="outline" onClick={(e: React.MouseEvent<HTMLButtonElement>) => {e.stopPropagation();}}>
                    <DotsVerticalIcon />
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
                <DropdownMenuItem asChild>
                    <div
                    className="px-2 rounded-sm hover:bg-gray-100 text-black-500"
                    onClick={(e) => {
                        e.stopPropagation();
                        setShowEditDeck(true);
                        setSelectedDeck(deck);
                    }}
                    >
                    Edit
                    </div>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                    <AlertDialog>
                        <AlertDialogTrigger asChild>
                            <div
                                className="px-2 text-red-500 rounded-sm hover:bg-gray-100"
                                role="button"
                            >
                                Delete
                            </div>
                        </AlertDialogTrigger>
                        <AlertDialogContent>
                            <AlertDialogHeader>
                                <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                                <AlertDialogDescription>
                                    This action cannot be undone. This will permanently delete this deck.
                                </AlertDialogDescription>
                            </AlertDialogHeader>

                            <AlertDialogFooter>
                                <AlertDialogCancel>Cancel</AlertDialogCancel>
                                <AlertDialogAction onClick={(e)=> {
                                    e.stopPropagation();
                                    deleteDeckById(deck.id)
                                    }}>
                                    Continue
                                </AlertDialogAction>
                            </AlertDialogFooter>
                        </AlertDialogContent>
                    </AlertDialog>
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
      </div>
    );
  };

  export default DeckActions;