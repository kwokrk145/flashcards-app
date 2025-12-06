import { Button } from "../ui/button";
import { CardType } from "../../data/types";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "../ui/dropdown-menu";
import { DotsVerticalIcon } from "@radix-ui/react-icons";
import useMutationCards from "../../hooks/use-mutation-cards";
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
import { setShowEditCard, setSelectedCard } from "../../lib/store";


const CardActions = ({ card }: {card: CardType}) => {
    const { deleteCardById } = useMutationCards(card.deckId);
    const handleDelete = async () => {
        deleteCardById(card.cardId);
    }
    return (
      <div>
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant="outline">
                    <DotsVerticalIcon />
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
                <DropdownMenuItem asChild>
                    <div
                    className="hover:bg-gray-100 rounded-sm px-2 text-black-500"
                    onClick={(e) => {
                        e.stopPropagation();
                        setShowEditCard(true);
                        setSelectedCard(card);
                    }}
                    >
                    Edit
                    </div>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                    <AlertDialog>
                        <AlertDialogTrigger asChild>
                            <div
                                className="hover:bg-gray-100 rounded-sm px-2 text-red-500"
                                role="button"
                            >
                                Delete
                            </div>
                        </AlertDialogTrigger>
                        <AlertDialogContent>
                            <AlertDialogHeader>
                                <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                                <AlertDialogDescription>
                                    This action cannot be undone. This will permanently delete this card.
                                </AlertDialogDescription>
                            </AlertDialogHeader>

                            <AlertDialogFooter>
                                <AlertDialogCancel>Cancel</AlertDialogCancel>
                                <AlertDialogAction onClick={handleDelete}>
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

  export default CardActions;