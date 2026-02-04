import i18n from "../i18n";
import Map from "../components/map/Map";
import Scenes from "../components/Scenes/Scenes";
import SideMenu from "../components/sidebar/SideMenu";
import About from "../components/about/About";
import InitialTour from "../components/tours/InitialTour";
import ToggleLanguage from "../components/project/controls/ToggleLanguage";

export default function Home() {
  return (
    <main className="min-h-svh fullscreen relative">
      <ToggleLanguage className="absolute lg:left-8 mobile-view:left-2 mobile-view:top-2 left-2 z-100 lg:top-8 top-2" />
      <InitialTour />
      <Scenes />
      <About />
      <Map />
      <SideMenu />
    </main>
  );
}
