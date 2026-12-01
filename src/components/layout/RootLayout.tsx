import { Outlet } from "react-router";
import { HashScrollManager } from "./HashScrollManager";
import { ThemeModeControl } from "../ui/ThemeModeControl";
import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";

export const RootLayout = () => {
  return (
    <>
      <SiteHeader themeControl={<ThemeModeControl />} />
      <HashScrollManager />
      <main>
        <Outlet />
      </main>
      <SiteFooter />
    </>
  );
};
