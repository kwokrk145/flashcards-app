import { openPage } from "@nanostores/router";
import { DeckType } from "../../data/types";
import DeckActions from "./deck-actions";
import { $router } from "../../lib/router";
type DeckProps = {
  deck: DeckType;
  setShowEditDeck: React.Dispatch<React.SetStateAction<boolean>>;
  setSelectedDeck: React.Dispatch<React.SetStateAction<DeckType | null>>;
};

const Deck = ({deck, setShowEditDeck, setSelectedDeck}: DeckProps) => {
    const navigateToDeck = () => {
    openPage($router, "deck", { deckId: deck.id });
  };
    return (
        <div 
            className="flex flex-col p-4"
            style={{
                width:"350px",
                height:"250px",
                border: "1px solid black"
            }}
            onClick={navigateToDeck}
        >
            <div className="flex flex-row justify-between">
                <div>
                    <p 
                        style={{
                            fontWeight: "bold",
                            fontSize: "20px"
                        }}
                    >{deck.title}</p>
                    <p>{deck.numberOfCards} cards</p>
                </div>
                <div onClick={(e) => e.stopPropagation()}>
                    <DeckActions 
                    deck={deck} 
                    setShowEditDeck={setShowEditDeck} 
                    setSelectedDeck={setSelectedDeck}/>

                </div>
                
            </div>
            <div className="mt-auto text-gray-500">
                {new Date(deck.date).toLocaleString("en-US", { month: "short", day: "numeric", year: "numeric", hour: "numeric", minute: "2-digit", hour12: true })}
            </div>
        </div>
    )
}
export default Deck;