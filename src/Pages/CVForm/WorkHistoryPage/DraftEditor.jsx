import React, { useState, useEffect } from "react";
import {
  Editor,
  EditorState,
  RichUtils,
  convertToRaw,
  convertFromRaw,
  Modifier,
  SelectionState,
} from "draft-js";
import "draft-js/dist/Draft.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBold,
  faItalic,
  faUnderline,
  faListUl,
  faListOl,
  faUndo,
  faRedo,
} from "@fortawesome/free-solid-svg-icons";
import "./drafteditor.css";

const DraftEditor = ({ onSave, initialContent, setInsertTextFunction }) => {
  const [editorState, setEditorState] = useState(() => {
    if (initialContent) {
      try {
        const contentState = convertFromRaw(JSON.parse(initialContent));
        return EditorState.createWithContent(contentState);
      } catch (error) {
        return EditorState.createEmpty();
      }
    }
    return EditorState.createEmpty();
  });

  useEffect(() => {
    if (initialContent) {
      try {
        const contentState = convertFromRaw(JSON.parse(initialContent));
        setEditorState((prevEditorState) => {
          const currentContent = prevEditorState.getCurrentContent();
          const newContent =
            EditorState.createWithContent(contentState).getCurrentContent();

          if (
            JSON.stringify(convertToRaw(currentContent)) ===
            JSON.stringify(convertToRaw(newContent))
          ) {
            return prevEditorState;
          }

          return EditorState.createWithContent(contentState);
        });
      } catch (error) {
        setEditorState(EditorState.createEmpty());
      }
    }
  }, [initialContent]);

  const handleKeyCommand = (command) => {
    const newState = RichUtils.handleKeyCommand(editorState, command);
    if (newState) {
      setEditorState(newState);
      return "handled";
    }
    return "not-handled";
  };

  const toggleInlineStyle = (style) => {
    setEditorState(RichUtils.toggleInlineStyle(editorState, style));
  };

  const toggleBlockType = (blockType) => {
    setEditorState(RichUtils.toggleBlockType(editorState, blockType));
  };

  const handleUndo = () => setEditorState(EditorState.undo(editorState));
  const handleRedo = () => setEditorState(EditorState.redo(editorState));

  const handleEditorChange = (newState) => {
    const selection = newState.getSelection();
    setEditorState(EditorState.forceSelection(newState, selection));
    const content = convertToRaw(newState.getCurrentContent());
    onSave(JSON.stringify(content));
  };

  const insertTextAtCursor = (text) => {
    const currentContent = editorState.getCurrentContent();
    const selection = editorState.getSelection();
    let newContentState = Modifier.insertText(
      currentContent,
      selection,
      text + "\n"
    );

    let newEditorState = EditorState.push(
      editorState,
      newContentState,
      "insert-characters"
    );
    setEditorState(
      EditorState.forceSelection(
        newEditorState,
        newContentState.getSelectionAfter()
      )
    );

    const content = convertToRaw(newEditorState.getCurrentContent());
    onSave(JSON.stringify(content));
  };

  useEffect(() => {
    if (setInsertTextFunction) {
      setInsertTextFunction(() => insertTextAtCursor);
    }
  }, [setInsertTextFunction, editorState]); // Add `editorState` dependency

  return (
    <div className="editor-container">
      {/* Toolbar */}
      <div className="toolbar">
        <button onClick={() => toggleInlineStyle("BOLD")}>
          <FontAwesomeIcon icon={faBold} />
        </button>
        <button onClick={() => toggleInlineStyle("ITALIC")}>
          <FontAwesomeIcon icon={faItalic} />
        </button>
        <button onClick={() => toggleInlineStyle("UNDERLINE")}>
          <FontAwesomeIcon icon={faUnderline} />
        </button>
        <button onClick={() => toggleBlockType("unordered-list-item")}>
          <FontAwesomeIcon icon={faListUl} />
        </button>
        <button onClick={() => toggleBlockType("ordered-list-item")}>
          <FontAwesomeIcon icon={faListOl} />
        </button>
        <button onClick={handleUndo}>
          <FontAwesomeIcon icon={faUndo} />
        </button>
        <button onClick={handleRedo}>
          <FontAwesomeIcon icon={faRedo} />
        </button>
      </div>

      <div className="maineditor">
        <Editor
          editorState={editorState}
          handleKeyCommand={handleKeyCommand}
          onChange={handleEditorChange}
          className="editor-box"
        />
      </div>
    </div>
  );
};

export default DraftEditor;
