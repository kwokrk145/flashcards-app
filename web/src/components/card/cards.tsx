import useQueryCards from "../../hooks/use-query-cards";
import Card from "./card";
import { useState } from "react";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
  PaginationEllipsis,
} from "../ui/pagination";




const Cards = ({ deckId }: { deckId: string }) => {
  
  const [page, setPage] = useState(1);
  const limit = 10;
  const sort = "desc";
  const { cards, meta } = useQueryCards(deckId, page, limit, sort);

  if (!cards || cards.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center flex-1 text-center ">
        No cards in this deck. Add some cards to get started!
      </div>
    )
  }
  let topText = "";
  if (meta) {
    const start = (meta.page -1) * meta.limit + 1;
    const end = Math.min(meta.page * meta.limit, meta.totalCount);
    topText = `${start} - ${end} of ${meta.totalCount} cards`;
  }

  let pages = [];
  if (meta) {
    for (let p = 1; p <= meta.totalPages; p++) {
        const first = p === 1;
        const last = p == meta.totalPages;
        const diff = Math.abs(p - meta.page);
        const close = diff <= 1;
        if (first || last || close) {
            pages.push(p);
        } else if (diff === 2) {
            pages.push("...");
        }
    }
  }
   return (
          <div className="flex flex-col w-full min-h-screen">
              <div className="w-full p-4 text-sm font-semibold text-right text-red-500 border-b">
                  {topText}
              </div>

              <div>
                 {cards.map((card) => (
                    <Card card={card} key={card.cardId} />
                  ))}
              </div>

              <div className="mt-4 mb-4">
                  {meta && meta.totalPages > 1 && (
                      <Pagination>
                          <PaginationContent>
                              <PaginationItem>
                                   <PaginationPrevious size="default" href="temp" onClick={(e) => {
                                      e.preventDefault();
                                      if (meta.page > 1) {
                                          setPage(meta.page - 1);
                                      }
                                  }}/>
                              </PaginationItem>
                              {pages.map((p, index) => {
                                  if (p === "...") {
                                      return <PaginationEllipsis key={index} />;
                                  }
                                  return (
                                      <PaginationItem key={index}>
                                          <PaginationLink size="default" href="temp" isActive={p === meta.page} onClick={(e)=> {
                                              e.preventDefault();
                                              setPage(p as number)
                                          }}>{p}
                                          </PaginationLink>
                                      </PaginationItem>
                                  )
                              })}
                              <PaginationItem>
                                  <PaginationNext size="default" href="temp" onClick={(e) => {
                                      e.preventDefault();
                                      if (meta.page < meta.totalPages) {
                                          setPage(meta.page + 1);
                                      }
                                  }}/>
                              </PaginationItem>
                          </PaginationContent>
                      </Pagination>
                  )}
              </div>
          </div>
      )
  
};

export default Cards;