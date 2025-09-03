import React, { useState } from "react";
import { saveAs } from "file-saver";
import { Document, Packer, Paragraph, TextRun } from "docx"; // từ docx
// import htmlDocx from "html-docx-js/dist/html-docx"; // từ html-docx-js

const ExportDocxOptions = ({ editorContent }) => {
  const [library, setLibrary] = useState("docx");

  const handleExport = () => {
    if (library === "docx") {
      // Xuất bằng docx
      const doc = new Document({
        sections: [
          {
            children: [
              new Paragraph({
                children: [new TextRun(editorContent || "No content")],
              }),
            ],
          },
        ],
      });

      Packer.toBlob(doc).then((blob) => {
        saveAs(blob, "example.docx");
      });
    } 
    // else if (library === "html-docx-js") {
    //   // Xuất bằng html-docx-js
    //   const converted = htmlDocx.asBlob(
    //     `<html><body>${editorContent || "No content"}</body></html>`
    //   );
    //   saveAs(converted, "example.docx");
    // }
  };

  return (
    <div className="p-4 border rounded shadow-md bg-white mt-4">
      <h2 className="font-bold mb-2">Chọn thư viện xuất .docx</h2>
      <div className="flex gap-4 mb-4">
        <label>
          <input
            type="radio"
            value="docx"
            checked={library === "docx"}
            onChange={(e) => setLibrary(e.target.value)}
          />
          <span className="ml-2">docx (chuẩn Word)</span>
        </label>
        <label>
          <input
            type="radio"
            value="html-docx-js"
            checked={library === "html-docx-js"}
            onChange={(e) => setLibrary(e.target.value)}
          />
          <span className="ml-2">html-docx-js (từ HTML)</span>
        </label>
      </div>
      <button
        onClick={handleExport}
        className="px-4 py-2 bg-blue-500 text-white rounded shadow hover:bg-blue-600"
      >
        Xuất file .docx
      </button>
    </div>
  );
};

export default ExportDocxOptions;
