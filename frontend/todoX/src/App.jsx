import { Toaster } from "sonner";
import { BrowserRouter, Route, Routes } from "react-router";
import HomePage from "./pages/HomePage.jsx";
import NotFound from "./pages/NotFound.jsx";

// Ứng dụng gốc: cấu hình thông báo và các tuyến điều hướng phía máy khách.
function App() {
  return (
    <div>
      {/* Thông báo toast dùng chung cho mọi trang. */}
      <Toaster richColors />
      <BrowserRouter>
        {/* Điều hướng tới màn hình chính và trang dự phòng cho URL không tồn tại. */}
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
