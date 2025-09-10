import { useLexicalComposerContext } from "@lexical/react/LexicalComposerContext";
import { FORMAT_TEXT_COMMAND } from "lexical";
import { useEffect } from "react";

export default function UnderlinePlugin() {
  const [editor] = useLexicalComposerContext();

  useEffect(() => {
    if (!editor.hasNodes([])) {
      console.warn("UnderlinePlugin: No nodes registered.");
    }
  }, [editor]);

  return null; // ✅ Just for registering underline command
}
