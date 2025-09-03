// src/components/EditorComparisonTable.jsx
import React from "react";
import "./EditorComparisonTable.css";

const EditorComparisonTable = () => {
  const editors = [
    {
      name: "CKEditor",
      features: "Plugin mạnh mẽ, collaborative editing",
      pros: "UI hiện đại, nhiều tính năng sẵn, có bản Cloud",
      cons: "Bản free hạn chế, bản thương mại khá đắt",
      support: "React, Angular, Vue",
      license: "Miễn phí + Thương mại",
    },
    {
      name: "TinyMCE",
      features: "Plugin, dễ tích hợp",
      pros: "Dễ cài, tài liệu phong phú, phổ biến lâu năm",
      cons: "Tính năng nâng cao cần trả phí",
      support: "React, Angular, Vue, jQuery",
      license: "Miễn phí + Thương mại",
    },
    {
      name: "Tiptap",
      features: "Editor hiện đại dựa trên ProseMirror",
      pros: "Rất tùy biến, extensible, tốt cho React/Vue",
      cons: "Học hơi khó, ít tài liệu hơn CKEditor/TinyMCE",
      support: "React, Vue",
      license: "Mã nguồn mở",
    },
    {
      name: "TextReader",
      features: "Text-to-speech",
      pros: "Đơn giản, hỗ trợ accessibility",
      cons: "Chỉ đọc văn bản, không có chỉnh sửa",
      support: "JavaScript thuần",
      license: "Tùy gói",
    },
    {
      name: "Slate",
      features: "Framework editor linh hoạt",
      pros: "Tùy biến cao, kiểm soát logic sâu",
      cons: "Phải tự code nhiều, không có sẵn plugin",
      support: "React",
      license: "Mã nguồn mở",
    },
  ];

  return (
    <div className="editor-table-container">
      <h2>So sánh các thư viện Editor</h2>
      <table className="editor-table">
        <thead>
          <tr>
            <th>Thư viện</th>
            <th>Chức năng chính</th>
            <th>Ưu điểm</th>
            <th>Nhược điểm</th>
            <th>Hỗ trợ framework</th>
            <th>Giấy phép</th>
          </tr>
        </thead>
        <tbody>
          {editors.map((editor, index) => (
            <tr key={index}>
              <td>{editor.name}</td>
              <td>{editor.features}</td>
              <td>{editor.pros}</td>
              <td>{editor.cons}</td>
              <td>{editor.support}</td>
              <td>{editor.license}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default EditorComparisonTable;
