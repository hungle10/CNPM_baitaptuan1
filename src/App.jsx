import React from "react";
import avatar from "./assets/image.png";
import "./App.css";

function App() {
  return (
    <div className="App">
      <div className="profile">
        <img src={avatar} alt="Avatar" className="avatar" />
        <h1>Lê Thái Hưng</h1>
        <p><strong>MSSV:</strong> 22110154</p>
        <p><strong>Trường:</strong> Đại học Sư Phạm Kĩ Thuật</p>
        <p className="desc">
          Xin chào! Mình là sinh viên năm 4, yêu thích lập trình web và học công nghệ mới.
        </p>
      </div>
    </div>
  );
}

export default App;