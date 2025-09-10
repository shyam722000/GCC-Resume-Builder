import { useLexicalComposerContext } from "@lexical/react/LexicalComposerContext";
import { FORMAT_TEXT_COMMAND, UNDO_COMMAND, REDO_COMMAND } from "lexical";
import { INSERT_UNORDERED_LIST_COMMAND, INSERT_ORDERED_LIST_COMMAND } from "@lexical/list";
import { FaBold, FaItalic, FaUnderline, FaListUl, FaListOl, FaUndo, FaRedo } from "react-icons/fa";

const ToolbarPlugin = () => {
  const [editor] = useLexicalComposerContext();

  const handleCommand = (command, value = null) => {
    editor.update(() => {
      if (value !== null) {
        editor.dispatchCommand(command, value);
      } else {
        editor.dispatchCommand(command);
      }
    });
  };

  const handleUnderline = () => {
    editor.dispatchCommand(FORMAT_TEXT_COMMAND, "underline"); // ✅ Forcing underline
  };


  return (
    <div className="WorkDescription_toolbar">
      <button title="Bold" onClick={() => handleCommand(FORMAT_TEXT_COMMAND, "bold")}>
        <FaBold />
      </button>
      <button title="Italic" onClick={() => handleCommand(FORMAT_TEXT_COMMAND, "italic")}>
        <FaItalic />
      </button>
      <button title="Underline" onClick={handleUnderline}>
        <FaUnderline />
      </button>
      <button title="Bullet List" onClick={() => handleCommand(INSERT_UNORDERED_LIST_COMMAND)}>
        <FaListUl />
      </button>
      <button title="Numbered List" onClick={() => handleCommand(INSERT_ORDERED_LIST_COMMAND)}>
        <FaListOl />
      </button>
      <button title="Undo" onClick={() => handleCommand(UNDO_COMMAND)}>
        <FaUndo />
      </button>
      <button title="Redo" onClick={() => handleCommand(REDO_COMMAND)}>
        <FaRedo />
      </button>
    </div>
  );
};

export default ToolbarPlugin;
