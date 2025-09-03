import React from "react";
import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";

const TiptapPage = () => {
  const editor = useEditor({
    extensions: [StarterKit],
    content: "<p>Hello Tiptap!</p>",
  });

  return (
    <div>
      <h2>Tiptap</h2>
      <EditorContent editor={editor} />
    </div>
  );
};

export default TiptapPage;
