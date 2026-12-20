import "./styles/App.css";
import { Game } from "./components/game/Game";
import { Header } from "./components/header/Header";
import { ToastContainer } from "react-toastify";
import { gameButtons } from "./data/defaultCards";
import { useState } from "react";

function App() {
  const [origButtons, setOrigButtons] = useState(gameButtons);
  const [settingsVersion, setSettingsVersion] = useState(0);

  return (
    <>
      <div className="flex flex-col min-h-screen">
        <Header
          gameButtons={origButtons}
          setGameButtons={setOrigButtons}
          setSettingsVersion={setSettingsVersion}
        />
        <Game gameButtons={origButtons} settingsVersion={settingsVersion} />
        <ToastContainer />
      </div>
    </>
  );
}

export default App;
