import { useEffect, useState } from "react";
import { useStore } from "@nanostores/react";
import { setDecks, $decks } from "../lib/store";
import { toast } from "sonner";
import { fetchDecks } from "../data/api";
import { DeckType } from "../data/types";
import { SessionExpiredError } from "../data/api";  // Add this import



function useQueryDecks(page = 1, limit = 10, sort: "asc" | "desc" = "desc") {
  const decks = useStore($decks);
  const [meta, setMeta] = useState<{ page: number; limit: number; totalPages: number; totalCount: number } | null>(null);

  const loadDecks = async () => {
    try {
      const fetchedDecks = await fetchDecks(page, limit, sort);
      setDecks([...fetchedDecks.data]);
      setMeta(fetchedDecks.meta);
    } catch (error) {
      if (error instanceof SessionExpiredError) return;
      const errorMessage =
        (error as Error).message ?? "Please try again later!";
      toast.error("Sorry! There was an error fetching the decks",
        { description: errorMessage }
      )
    }
  };

  useEffect(() => {
    loadDecks();
  }, [page, limit, sort]);

  return { decks, meta, refetch: loadDecks };
}

export default useQueryDecks;