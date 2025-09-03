import React from "react";
import { NavLink } from "react-router-dom";
import "./EditorNavbar.css";

const EditorNavbar = () => {
  return (
    <nav className="editor-navbar">
      <NavLink to="/ckeditor">CKEditor</NavLink>
      <NavLink to="/tinymce">TinyMCE</NavLink>
      <NavLink to="/tiptap">Tiptap</NavLink>
      <NavLink to="/textreader">TextReader</NavLink>
      <NavLink to="/slate">Slate</NavLink>
      <NavLink to="/compare">So sánh</NavLink>
    </nav>
  );
};

export default EditorNavbar;
