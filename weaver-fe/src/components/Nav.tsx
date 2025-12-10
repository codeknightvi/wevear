import { Link } from "react-router-dom";
import {
  NavigationMenu,
  // NavigationMenuContent,
  // NavigationMenuIndicator,
  navigationMenuTriggerStyle,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  // NavigationMenuTrigger,
  // NavigationMenuViewport,
} from "./ui/navigation-menu";
import { routes } from "@config/routes";

export function Nav() {
  return (
    <NavigationMenu>
      <NavigationMenuList className="w-screen">
        <NavigationMenuItem>
          <NavigationMenuLink asChild className={navigationMenuTriggerStyle()}>
            <Link to={routes.home.path}>Home</Link>
          </NavigationMenuLink>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuLink asChild className={navigationMenuTriggerStyle()}>
            <Link to={routes.product.path}>Product</Link>
          </NavigationMenuLink>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  );
}
