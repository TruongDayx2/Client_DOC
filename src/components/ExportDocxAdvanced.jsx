import {
  Document,
  Packer,
  Paragraph,
  TextRun,
  HeadingLevel,
  Header,
  Footer,
  AlignmentType,
  Table,
  TableRow,
  TableCell,
  WidthType,
  ImageRun,
} from "docx";
import { saveAs } from "file-saver";

export default function ExportDocxAdvanced({ editorData }) {
  const exportDocx = async () => {
    console.log("Editor Data:", editorData);
    const parser = new DOMParser();
    const htmlDoc = parser.parseFromString(editorData, "text/html");

    const paragraphs = [];

    htmlDoc.body.childNodes.forEach((node) => {
      if (node.nodeName === "P") {
        const runs = [];
        node.childNodes.forEach((child) => {
          if (child.nodeName === "#text") {
            runs.push(new TextRun(child.textContent));
          } else if (child.nodeName === "STRONG" || child.nodeName === "B") {
            runs.push(new TextRun({ text: child.textContent, bold: true }));
          } else if (child.nodeName === "EM" || child.nodeName === "I") {
            runs.push(new TextRun({ text: child.textContent, italics: true }));
          } else if (child.nodeName === "U") {
            runs.push(new TextRun({ text: child.textContent, underline: {} }));
          } else if (child.nodeName === "A") {
            runs.push(
              new TextRun({
                text: child.textContent,
                style: "Hyperlink",
              })
            );
          }
        });
        paragraphs.push(new Paragraph({ children: runs }));
      } else if (node.nodeName === "H1") {
        paragraphs.push(
          new Paragraph({ text: node.textContent, heading: HeadingLevel.HEADING_1 })
        );
      } else if (node.nodeName === "H2") {
        paragraphs.push(
          new Paragraph({ text: node.textContent, heading: HeadingLevel.HEADING_2 })
        );
      } else if (node.nodeName === "UL") {
        node.childNodes.forEach((li) => {
          if (li.nodeName === "LI") {
            paragraphs.push(new Paragraph({ text: li.textContent, bullet: { level: 0 } }));
          }
        });
      } else if (node.nodeName === "OL") {
        node.childNodes.forEach((li) => {
          if (li.nodeName === "LI") {
            paragraphs.push(
              new Paragraph({
                text: li.textContent,
                numbering: { reference: "my-crazy-numbering", level: 0 },
              })
            );
          }
        });
      }
    });

    // --- Sample Table ---
    const table = new Table({
      width: { size: 100, type: WidthType.PERCENTAGE },
      rows: [
        new TableRow({
          children: [
            new TableCell({ children: [new Paragraph("Cột 1")] }),
            new TableCell({ children: [new Paragraph("Cột 2")] }),
          ],
        }),
        new TableRow({
          children: [
            new TableCell({ children: [new Paragraph("Dữ liệu 1")] }),
            new TableCell({ children: [new Paragraph("Dữ liệu 2")] }),
          ],
        }),
      ],
    });

    // --- Sample Image ---
    const imageResponse = await fetch("./src/assets/29.png");
    const imageBuffer = await imageResponse.arrayBuffer();

    const imagePara = new Paragraph({
      children: [
        new ImageRun({
          data: imageBuffer,
          transformation: { width: 150, height: 150 },
        }),
      ],
    });

    // --- Final Document ---
    const doc = new Document({
      sections: [
        {
          headers: {
            default: new Header({
              children: [new Paragraph("📄 Header Demo")],
            }),
          },
          footers: {
            default: new Footer({
              children: [
                new Paragraph({
                  children: [new TextRun("📌 Footer Demo - 2025")],
                  alignment: AlignmentType.CENTER,
                }),
              ],
            }),
          },
          children: [
            ...paragraphs,
            new Paragraph("📊 Ví dụ bảng:"),
            table,
            new Paragraph("🖼️ Ví dụ ảnh:"),
            imagePara,
          ],
        },
      ],
    });

    const blob = await Packer.toBlob(doc);
    saveAs(blob, "Full_Demo.docx");
  };

  return (
    <div style={{ marginTop: "20px" }}>
      <button onClick={exportDocx}>📤 Xuất DOCX Nâng Cao</button>
    </div>
  );
}
