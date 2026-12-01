import { Outlet } from "react-router";
import { ThemeModeControl } from "../ui/ThemeModeControl";
import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";

export function RootLayout() {
  return (
    <>
      <SiteHeader themeControl={<ThemeModeControl />} />
      <main>
        <Outlet />
      </main>
      <SiteFooter />
    </>
  );
}
