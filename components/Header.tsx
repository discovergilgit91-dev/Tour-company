import HeaderClient from "./HeaderClient";
import { getNavMenus } from "@/lib/navMenus";

// Server wrapper: resolves the dropdown menus' content here so that data
// never ships to the browser as a separate payload.
export default function Header() {
  return <HeaderClient menus={getNavMenus()} />;
}
