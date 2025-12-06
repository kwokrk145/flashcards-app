
import {useEffect, useState } from "react";
import { CardType, DeckType } from "./data/types";
import { Toaster } from "./components/ui/sonner";
import Sidebar from "./components/layout/sidebar";
import Feed from "./components/layout/feed";
import { useStore } from "@nanostores/react";
import { $router } from "./lib/router";
import { Button } from "./components/ui/button"; 
import { openPage } from "@nanostores/router";
import Login from "./pages/login";
import Register from "./pages/register";
import UserMenu from "./components/layout/user-menu";
import { clearUser, setUser } from "./lib/store";
import { validateSession } from "./data/api";  
function App() {
  const [showAddDeck, setShowAddDeck] = useState<boolean>(false);
  const [showEditDeck, setShowEditDeck] = useState<boolean>(false);
  const [selectedDeck, setSelectedDeck] = useState<DeckType | null>(null);
  const page = useStore($router); 

  useEffect(() => {
    const checkSession = async () => {
      console.log("checking session");
      const user = await validateSession();
      if (user) {
        console.log(user);
        setUser(user);
      } else {
        clearUser();
        if (page?.route !== "login" && page?.route !== "register") {
          openPage($router, "login");
        }
      }
    }
    checkSession();
    }, []);

  const navigateHome = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    openPage($router, "home");
  };
  if (!page) {
    return (
      <div className="flex flex-col items-center justify-center min-h-dvh">
        <div style={{ fontSize: "30px" }} className="p-2 font-semibold text-red-500">Not Found (404)</div>
        <div className="p-2">Oops! The page you're looking for does not exist.</div>
        <Button
          className="mt-4 text-white"
          onClick={navigateHome}
        >
          Go Home
        </Button>

      </div>
    );
  }
  if (page.route === "login" || page.route === "register") {
    return (
      <div className="flex items-center justify-center min-h-dvh">
        {page.route === "login" && <Login />}
        {page.route === "register" && <Register />}
        <Toaster />
      </div>
      
    );
  }
  
  return (
    <div className="flex min-h-dvh">
      <div className="flex-1 min-w-14">
        <Sidebar showAddDeck={showAddDeck} setShowAddDeck={setShowAddDeck} />
      </div>
      <div className="w-full max-w-md mx-auto md:max-w-lg">
        {page.route === "home" && (
        <Feed
          showAddDeck={showAddDeck}
          setShowAddDeck={setShowAddDeck}
          showEditDeck={showEditDeck}
          setShowEditDeck={setShowEditDeck}
          selectedDeck={selectedDeck}
          setSelectedDeck={setSelectedDeck}
          deckId={null} // home view
        />
      )}

      {page.route === "deck" && (
        <Feed
          showAddDeck={showAddDeck}
          setShowAddDeck={setShowAddDeck}
          showEditDeck={showEditDeck}
          setShowEditDeck={setShowEditDeck}
          selectedDeck={selectedDeck}
          setSelectedDeck={setSelectedDeck}
          deckId={page.params.deckId}
        />
      )}
      </div>
      <div className="flex-1"><UserMenu /></div>
      <Toaster />
    </div>
  );
}

export default App;
