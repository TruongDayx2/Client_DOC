import React from "react";
import "./EditorComparisonTable.css"; // tái sử dụng CSS cũ

const DocxComparisonTable = () => {
  return (
    <table className="editor-table">
      <thead>
        <tr>
          <th>Thư viện</th>
          <th>Chức năng chính</th>
          <th>Ưu điểm</th>
          <th>Nhược điểm</th>
          <th>Phổ biến</th>
          <th>Độ khó học</th>
          <th>Trường hợp sử dụng</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><b>docx (dolanmiu/docx)</b></td>
          <td>Tạo và xuất DOCX bằng JS, hỗ trợ định dạng nâng cao</td>
          <td>API mạnh, hỗ trợ bảng, header/footer, style, hình ảnh</td>
          <td>Cú pháp dài, cần code nhiều để custom</td>
          <td>Cao (20k+ stars GitHub)</td>
          <td>Trung bình - cần đọc docs</td>
          <td>Ứng dụng cần sinh báo cáo động, xuất tài liệu từ dữ liệu</td>
        </tr>
        <tr>
          <td><b>PizZip + Docxtemplater</b></td>
          <td>Dùng template `.docx` sẵn, thay biến trong file</td>
          <td>Rất nhanh, dễ dùng khi đã có mẫu sẵn</td>
          <td>Khó custom layout động, hạn chế với logic phức tạp</td>
          <td>Khá phổ biến trong lĩnh vực xuất báo cáo</td>
          <td>Dễ học (chỉ cần biết template)</td>
          <td>Khi có file mẫu Word cố định, chỉ cần thay dữ liệu</td>
        </tr>
        <tr>
          <td><b>html-docx-js</b></td>
          <td>Convert HTML → DOCX trực tiếp</td>
          <td>Dễ dùng, chỉ cần viết HTML rồi export</td>
          <td>Định dạng dễ lỗi, ít được maintain, không hỗ trợ nâng cao</td>
          <td>Thấp (ít người dùng)</td>
          <td>Dễ học</td>
          <td>Khi chỉ cần convert nhanh nội dung HTML sang Word</td>
        </tr>
        <tr>
          <td><b>mammoth.js</b></td>
          <td>Đọc DOCX và convert → HTML sạch</td>
          <td>Giữ nội dung gọn, không kèm style xấu</td>
          <td>Không mạnh về xuất DOCX, chỉ phù hợp import</td>
          <td>Trung bình (chủ yếu dùng để đọc docx)</td>
          <td>Dễ học</td>
          <td>Khi cần import file DOCX vào editor (CKEditor, Quill...)</td>
        </tr>
      </tbody>
    </table>
  );
};

export default DocxComparisonTable;
