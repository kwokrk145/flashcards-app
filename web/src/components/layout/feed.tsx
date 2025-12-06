
import Decks from "../deck/decks";

import { CardType, DeckType } from "../../data/types";
import EditDeck from "../deck/edit-deck";
import useQueryPosts from "../../hooks/use-query-decks"; 
import Header from "./header";
import AddDeck from "../deck/add-deck";
import { useStore } from "@nanostores/react";
import { $showAddCard, $selectedCard } from "../../lib/store";
import AddCard from "../card/add-card";
import Cards from "../card/cards";
import EditCard from "../card/edit-card";

type FeedProps = {
  showAddDeck: boolean;
  showEditDeck: boolean;
  setShowAddDeck: React.Dispatch<React.SetStateAction<boolean>>;
  setShowEditDeck: React.Dispatch<React.SetStateAction<boolean>>;
  selectedDeck: DeckType | null;
  setSelectedDeck: React.Dispatch<React.SetStateAction<DeckType | null>>;
  deckId?: string | null;
};

const Feed = ({ showAddDeck, 
                setShowAddDeck, 
                showEditDeck, 
                setShowEditDeck, 
                selectedDeck, 
                setSelectedDeck,
                deckId}: FeedProps) => {
  const { decks } = useQueryPosts();
  const showNewCardEditor = useStore($showAddCard);
  const selected = useStore($selectedCard);

  if (!deckId) {
    return (
      <div className="flex flex-col w-full min-h-screen border-x ">
        <Header />
        {showAddDeck && (
        <AddDeck 
          showAddDeck={showAddDeck}
          setShowAddDeck={setShowAddDeck}
        />)}
        {showEditDeck && (
        <EditDeck 
          deck={selectedDeck}
          showEditDeck={showEditDeck} 
          setShowEditDeck={setShowEditDeck}
        />
        
      )}
      <Decks
        setShowEditDeck={setShowEditDeck}
        setSelectedDeck={setSelectedDeck}
      />

      </div>
    )
  }

  return (
    <div 
      className="flex flex-col w-full min-h-screen border-x "
    >
      <Header />
      {/* {showAddDeck && (
        <AddDeck 
          showAddDeck={showAddDeck}
          setShowAddDeck={setShowAddDeck}
        />
      )}

      {showEditDeck && (
        <EditDeck 
          deck={selectedDeck}
          showEditDeck={showEditDeck} 
          setShowEditDeck={setShowEditDeck}
        />
      )}

      
      <Decks
        decks={decks}
        setShowEditDeck={setShowEditDeck}
        setSelectedDeck={setSelectedDeck}
      /> */}
      {showNewCardEditor && (<AddCard deckId={deckId} />)}
      <Cards deckId={deckId}/>
      {selected && <EditCard card={selected} />}
    </div>
  );
};

export default Feed;
