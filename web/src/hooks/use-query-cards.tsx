import { useEffect, useState } from "react";
import { fetchCards } from "../data/api";
import { useStore } from "@nanostores/react";
import { setCards, $cards } from "../lib/store";
import { toast } from "sonner";

function useQueryCards(deckId: string, page = 1, limit = 10, sort: "asc" | "desc" = "desc") {
  const cards = useStore($cards);
  const [meta, setMeta] = useState<{ page: number; limit: number; totalPages: number; totalCount: number } | null>(null);
  const loadCards = async () => {
    try {
      const fetchedCards = await fetchCards(deckId, page, limit, sort);
      setCards([...fetchedCards.data]);
      setMeta(fetchedCards.meta);
    } catch (error) {
      const errorMessage =
        (error as Error).message ?? "Please try again later!";
      toast.error("Sorry! There was an error fetching the cards",
        { description: errorMessage }
      )
    }
  };

  useEffect(() => {
    loadCards();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [deckId, page, limit, sort]);

  return { cards, meta };
}

export default useQueryCards;