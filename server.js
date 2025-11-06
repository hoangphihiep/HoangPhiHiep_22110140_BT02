import express from "express"; // nạp express
import bodyParser from "body-parser"; // nạp body-parser để lấy tham số từ client
import viewEngine from "./src/config/viewEngine.js"; // nạp file viewEngine
import initWebRoutes from "./src/route/web.js"; // nạp file route web
import connectDB from "./src/config/configdb.js"; // nạp file kết nối database
import dotenv from "dotenv"; // nạp thư viện dotenv để đọc file .env

dotenv.config(); // gọi hàm config của dotenv để chạy lệnh process.env.PORT

let app = express();

// =======================
// ⚙️ Cấu hình ứng dụng
// =======================
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

viewEngine(app);     // thiết lập view engine EJS
initWebRoutes(app);  // nạp các route web
connectDB();         // kết nối tới database

// =======================
// 🚀 Khởi động server
// =======================
let port = process.env.PORT || 6969; // tạo tham số port, mặc định 6969 nếu chưa có .env

app.listen(port, () => {
  console.log("✅ Backend Node.js is running on the port: " + port);
});
