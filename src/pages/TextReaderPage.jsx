import React, { useState } from "react";

const TextReaderPage = () => {
  const [text, setText] = useState("Xin chào, tôi là Text-to-Speech demo!");

  const speak = () => {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "vi-VN"; // đổi sang "en-US" nếu cần tiếng Anh
    speechSynthesis.speak(utterance);
  };

  return (
    <div>
      <h2>TextReader</h2>
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        rows={4}
        cols={50}
      />
      <br />
      <button onClick={speak}>Đọc văn bản</button>
    </div>
  );
};

export default TextReaderPage;
