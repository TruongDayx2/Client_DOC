import React, { useState } from "react";
import { CKEditor } from "@ckeditor/ckeditor5-react";
import ClassicEditor from "@ckeditor/ckeditor5-build-classic";
import ExportDocxOptions from "../components/ExportDocxOptions";
import ExportDocxAdvanced from "../components/ExportDocxAdvanced";

const CKEditorPage = () => {
  const [content, setContent] = useState("");

  return (
    <div>
      <h2>CKEditor</h2>
      <CKEditor
        editor={ClassicEditor}
        data="<p>Hello CKEditor!</p>"
        onChange={(event, editor) => {
          const data = editor.getData();
          setContent(data);
          console.log("content", content);
        }}
      />
      <h4>Output:</h4>
      <div dangerouslySetInnerHTML={{ __html: content }} />
  
    <ExportDocxOptions editorContent={content} />
    <ExportDocxAdvanced editorData={content} />
    </div>
  );
};

export default CKEditorPage;
