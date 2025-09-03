import React, { useState } from "react";
import { Editor } from "@tinymce/tinymce-react";

const TinyMCEPage = () => {
  const [content, setContent] = useState("");

  return (
    <div>
      <h2>TinyMCE</h2>
      <Editor
        apiKey="" // có thể để trống khi test
        initialValue="<p>Hello TinyMCE!</p>"
        init={{
          height: 300,
          menubar: true,
          plugins: "link image code lists",
          toolbar: "undo redo | bold italic | alignleft aligncenter alignright | code",
        }}
        onEditorChange={(newValue) => setContent(newValue)}
      />
      <h4>Output:</h4>
      <div dangerouslySetInnerHTML={{ __html: content }} />
    </div>
  );
};

export default TinyMCEPage;
