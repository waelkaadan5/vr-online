import i18n from "../i18n";
import Main from "../components/Main";
import Map from "../components/map/Map";
import Scenes from "../components/Scenes/Scenes";
import SideMenu from "../components/sidebar/SideMenu";
import About from "../components/about/About";

import { VistaProvider } from "../context/VistaProvider";

export default function Home() {
  return (
    <Main>
      <Scenes />
      <About />
      <VistaProvider>
        <Map />
        <SideMenu />
      </VistaProvider>
    </Main>
  );
}
