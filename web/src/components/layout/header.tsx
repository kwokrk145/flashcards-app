import { useStore } from "@nanostores/react";
import { Button } from "../ui/button";
import { $router } from "../../lib/router";

const Header = () => {
  const page = useStore($router);

  if (!page) {
    return null;
  }
  return (<></>);
};

export default Header;
