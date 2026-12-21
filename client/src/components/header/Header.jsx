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
        className="h-11 p-1 cursor-pointer rounded-xl border border-[#295080] bg-[#112748] text-[16px] font-semibold text-[#E2E8F0] transition-all duration-200 hover:border-[#38D5FF] hover:bg-[#193B64] hover:text-[#FFFFFF] selection:active:scale-95"
        onClick={() => {
          setIsMenuOpen(true);
          setIsOverlayExists(true);
        }}
      >
        <div className="flex flex-row gap-1">
          <span className="h-5 w-5">⚙</span>
          <span>Настройки</span>
        </div>
      </button>

      {isMenuOpen && isOverlayExists && (
        <div
          className={
            isOverlayExists
              ? "fixed inset-0 z-50 flex items-center justify-center bg-[rgba(0,0,0,0.65)] backdrop-blur-sm"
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
