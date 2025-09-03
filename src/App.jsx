import React from "react";
import { Routes, Route } from "react-router-dom";
import EditorNavbar from "./components/Navbar/EditorNavbar";
import CKEditorPage from "./pages/CKEditorPage";
import TinyMCEPage from "./pages/TinyMCEPage";
import TiptapPage from "./pages/TiptapPage";
import TextReaderPage from "./pages/TextReaderPage";
import SlatePage from "./pages/SlatePage";
import Compare from "./pages/Compare";
import EditorComparisonTable from "./components/Compare/EditorComparisonTable";
import "./App.css";

const App = () => {
  return (
    <div>
      <EditorNavbar />
      
      <div className="content">
        <Routes>
          <Route path="/ckeditor" element={<CKEditorPage />} />
          <Route path="/tinymce" element={<TinyMCEPage />} />
          <Route path="/tiptap" element={<TiptapPage />} />
          <Route path="/textreader" element={<TextReaderPage />} />
          <Route path="/slate" element={<SlatePage />} />
          <Route path="/compare" element={<Compare />} />
        </Routes>
      </div>
    </div>
  );
};

export default App;
