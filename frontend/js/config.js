// Cấu hình chung của frontend.
// - Luôn dùng localhost cho API khi chạy local để cookie OAuth khớp với callback URI.
// - Khi deploy lên Vercel: điền URL Backend thực tế vào PRODUCTION_API_URL bên dưới
//   (ví dụ: "https://agile-backend.onrender.com/api"). Nếu để trống sẽ gọi "/api" cùng tên miền.
const PRODUCTION_API_URL = "https://unwitting-glamorous-wisdom.ngrok-free.dev/api";

const IS_LOCALHOST = ["localhost", "127.0.0.1"].includes(window.location.hostname);

const CONFIG = {
  API_BASE_URL: IS_LOCALHOST
    ? "http://localhost:8000/api"
    : (PRODUCTION_API_URL || `${window.location.origin}/api`),
  APP_NAME: "Agile Workspace",
};
