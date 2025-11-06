import express from "express";

// Cấu hình view engine cho ứng dụng Express
let configViewEngine = (app) => {
  app.use(express.static("./src/public")); // thư mục chứa file tĩnh (ảnh, css, js)
  app.set("view engine", "ejs");           // thiết lập view engine là EJS
  app.set("views", "./src/views");         // thư mục chứa các file EJS
};

export default configViewEngine;
