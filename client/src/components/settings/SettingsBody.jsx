import { MoveRow } from "./MovableRow";
import { useSortable, isSortable } from "@dnd-kit/react/sortable";
import { DragDropProvider } from "@dnd-kit/react";

export function SettingsBody({
  potentialUpdatedButtons,
  setPotentialUpdatedButtons,
  setHasMenuError,
}) {
  const handleDragEnd = (event) => {
    if (event.canceled) return;

    const { source } = event.operation;

    if (isSortable(source)) {
      const { initialIndex, index } = source;

      if (initialIndex !== index) {
        setPotentialUpdatedButtons((prevButtons) => {
          const newItems = [...prevButtons];
          const [removed] = newItems.splice(initialIndex, 1);
          newItems.splice(index, 0, removed);
          return newItems;
        });
      }
    }
  };

  return (
    <>
      <DragDropProvider onDragEnd={handleDragEnd}>
        <div className="mt-4 flex-1 justify-between overflow-y-auto">
          <ul className="flex flex-col gap-2">
            {potentialUpdatedButtons.map((gameButton, index) => {
              if (!gameButton.visible) return <li key={gameButton.id}></li>;
              return (
                <CardListItem
                  gameButtons={potentialUpdatedButtons}
                  gameButton={gameButton}
                  key={gameButton.id}
                  id={gameButton.id}
                  index={index}
                  setPotentialUpdatedButtons={setPotentialUpdatedButtons}
                  setHasMenuError={setHasMenuError}
                />
              );
            })}
          </ul>
        </div>
      </DragDropProvider>
    </>
  );
}

function CardListItem({
  gameButtons,
  gameButton,
  id,
  index,
  setPotentialUpdatedButtons,
  setHasMenuError,
}) {
  const { ref, handleRef } = useSortable({
    id: id,
    index: index,
  });

  return (
    <>
      <li ref={ref}>
        <MoveRow
          handleRef={handleRef}
          gameButtons={gameButtons}
          gameButton={gameButton}
          gameButtonIndex={index}
          setPotentialUpdatedButtons={setPotentialUpdatedButtons}
          setHasMenuError={setHasMenuError}
        />
      </li>
    </>
  );
}
