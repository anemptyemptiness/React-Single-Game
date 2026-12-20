import { useState } from "react";
import PropTypes from "prop-types";
import { SettingsMenu } from "../settings/SettingsMenu";

export function Header({ gameButtons, setGameButtons, setSettingsVersion }) {
  return (
    <>
      <div className="flex items-center justify-between">
        <div className="mt-2 ml-2">Task 4, Dmitry Nerusskov</div>
        <div className="mt-2 mr-2">
          <SettingsButton
            origButtons={gameButtons}
            setOrigButtons={setGameButtons}
            setSettingsVersion={setSettingsVersion}
          />
        </div>
      </div>
    </>
  );
}

function SettingsButton({ origButtons, setOrigButtons, setSettingsVersion }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isOverlayExists, setIsOverlayExists] = useState(false);

  return (
    <>
      <button
        className="settings-btn"
        onClick={() => {
          setIsMenuOpen(true);
          setIsOverlayExists(true);
        }}
      >
        <span>⚙ Настройки</span>
      </button>

      {isMenuOpen && isOverlayExists && (
        <div
          className={
            isOverlayExists
              ? "flex bg-[rgba(0,0,0,0.65)] fixed inset-0 z-50 backdrop-blur-sm items-center justify-center"
              : ""
          }
          onClick={() => {
            setIsMenuOpen(false);
            setIsOverlayExists(false);
          }}
        >
          <SettingsMenu
            origButtons={origButtons}
            setOrigButtons={setOrigButtons}
            setIsMenuOpen={setIsMenuOpen}
            setSettingsVersion={setSettingsVersion}
          />
        </div>
      )}
    </>
  );
}

Header.propTypes = {
  gameButtons: PropTypes.arrayOf(PropTypes.object).isRequired,
};
