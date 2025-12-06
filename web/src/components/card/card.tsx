import type { CardType } from "../../data/types";
import { useState } from "react";
import CardActions from "./card-actions";

const Card = ({ card }: { card: CardType }) => {
  const [isFlipped, setIsFlipped] = useState(false);
  const toggle = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsFlipped((v) => !v);
  };

  return (
    <div className="flex flex-row justify-center p-2">
      <div 
          className="flex items-center justify-center p-4 mr-2 rounded"
          style={{
              width:"350px",
              height:"250px",
              border: "1px solid black"
          }}
          onClick={toggle}
          >
          {isFlipped ? (
            <div className="text-center">
              <p>{card.back}</p>
            </div>
          ) : (
            <div className="text-center">
              <p>{card.front}</p>
            </div>
          )
          }
      </div>
      <CardActions card={card} />
          
    </div>
  )
};

export default Card;

              