import {
  HomeIcon,
  MagnifyingGlassIcon,
  PlusCircledIcon,
} from "@radix-ui/react-icons";
import { Button } from "../ui/button";
import {
  $showAddCard, 
  toggleAddCard,
} from "../../lib/store";
import { useStore } from "@nanostores/react";
import { $router } from "../../lib/router";
import { openPage } from "@nanostores/router";
type SidebarProps = {
  showAddDeck: boolean;
  setShowAddDeck: React.Dispatch<React.SetStateAction<boolean>>;
};

const Sidebar = ({ showAddDeck, setShowAddDeck }: SidebarProps) => {
  const showAddCard = useStore($showAddCard);
  const page = useStore($router);

  const navigateHome = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    openPage($router, "home");
  };

  if (!page) {
    return null;
  }
  
  return (
    <div className="flex flex-col items-end p-2 space-y-2 items-align">
      <Button aria-label={"Home"} variant="ghost" size="icon" onClick={navigateHome}>
        <HomeIcon className="w-5 h-5" />
      </Button>
      <Button aria-label={"Search"} variant="ghost" size="icon">
        <MagnifyingGlassIcon className="w-5 h-5" />
      </Button>
      {page.route === "home" && !showAddDeck && (
        <Button aria-label={"Make a Post"} variant="default" size="icon"
        onClick={() => setShowAddDeck(true)}
        >
          <PlusCircledIcon className="w-5 h-5" />
        </Button>
      )}
      {page.route === "deck" && !showAddCard && (
        <Button
          aria-label={"Make a Card"}
          variant="destructive"
          size="icon"
          onClick={() => {
            toggleAddCard();
          }}
        >
          <PlusCircledIcon className="w-5 h-5"/>
        </Button>
      )

      }
    </div>
  );
};

export default Sidebar;
