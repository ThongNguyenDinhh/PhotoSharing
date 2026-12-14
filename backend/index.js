require("dotenv").config();

const express = require("express");
const cors = require("cors");
const session = require("express-session");
const multer = require("multer");
const path = require("path");

const dbConnect = require("./db/dbConnect");
const User = require("./db/userModel");
const Photo = require("./db/photoModel");

const UserRouter = require("./routes/UserRouter");
const PhotoRouter = require("./routes/PhotoRouter");

const app = express();
const isProduction = process.env.NODE_ENV === "production";

dbConnect();

app.use(cors({
  origin: true,
  credentials: true,
}));

app.use(express.json());

if (isProduction) {
  app.set("trust proxy", 1);
}

app.use(session({
  secret: process.env.SESSION_SECRET || "photo-sharing-secret",
  resave: false,
  saveUninitialized: false,
  cookie: {
    httpOnly: true,
    sameSite: isProduction ? "none" : "lax",
    secure: isProduction,
  },
}));

// Đăng nhập
app.post("/admin/login", async (request, response) => {
  try {
    const { login_name, password } = request.body;

    if (!login_name || !password) {
      return response.status(400).send("Vui lòng nhập tài khoản và mật khẩu");
    }

    const user = await User.findOne({ login_name });

    if (!user || user.password !== password) {
      return response.status(400).send("Tài khoản hoặc mật khẩu không đúng");
    }

    request.session.user = {
      _id: user._id,
      first_name: user.first_name,
      last_name: user.last_name,
    };

    response.json(request.session.user);
  } catch (error) {
    response.status(500).send(error.message);
  }
});

// Đăng xuất
app.post("/admin/logout", (request, response) => {
  if (!request.session.user) {
    return response.status(400).send("Bạn chưa đăng nhập");
  }

  request.session.destroy((error) => {
    if (error) {
      return response.status(500).send("Không thể đăng xuất");
    }

    response.clearCookie("connect.sid");
    response.json({ message: "Đăng xuất thành công" });
  });
});

// Đăng ký tài khoản
app.post("/user", async (request, response) => {
  try {
    const {
      login_name,
      password,
      first_name,
      last_name,
      location,
      description,
      occupation,
    } = request.body;

    if (
      typeof login_name !== "string" || !login_name.trim() ||
      typeof password !== "string" || !password.trim() ||
      typeof first_name !== "string" || !first_name.trim() ||
      typeof last_name !== "string" || !last_name.trim()
    ) {
      return response.status(400).send(
        "Tên đăng nhập, mật khẩu, họ và tên không được để trống"
      );
    }

    const existingUser = await User.findOne({
      login_name: login_name.trim(),
    });

    if (existingUser) {
      return response.status(400).send("Tên đăng nhập đã tồn tại");
    }

    const user = await User.create({
      login_name: login_name.trim(),
      password,
      first_name: first_name.trim(),
      last_name: last_name.trim(),
      location: location || "",
      description: description || "",
      occupation: occupation || "",
    });

    response.status(201).json({
      _id: user._id,
      login_name: user.login_name,
      first_name: user.first_name,
      last_name: user.last_name,
    });
  } catch (error) {
    response.status(500).send(error.message);
  }
});

// Cho phép hiển thị ảnh đã lưu
app.use("/images", express.static(path.join(__dirname, "images")));

// Kiểm tra đăng nhập trước khi sử dụng các API dữ liệu
function checkLogin(request, response, next) {
  if (!request.session.user) {
    return response.status(401).send("Vui lòng đăng nhập");
  }

  next();
}

app.use(checkLogin);

// Kiểm tra phiên đăng nhập khi tải lại trang
app.get("/admin/me", (request, response) => {
  response.json(request.session.user);
});

// Thêm bình luận
app.post("/commentsOfPhoto/:photo_id", async (request, response) => {
  try {
    const comment = request.body.comment;

    if (typeof comment !== "string" || !comment.trim()) {
      return response.status(400).send("Bình luận không được để trống");
    }

    const photo = await Photo.findById(request.params.photo_id);

    if (!photo) {
      return response.status(400).send("Không tìm thấy ảnh");
    }

    photo.comments.push({
      comment: comment.trim(),
      user_id: request.session.user._id,
    });

    await photo.save();

    response.json({ message: "Đã thêm bình luận" });
  } catch (error) {
    response.status(400).send(error.message);
  }
});

// Cấu hình lưu ảnh
const storage = multer.diskStorage({
  destination: path.join(__dirname, "images"),
  filename: (request, file, callback) => {
    callback(null, Date.now() + path.extname(file.originalname));
  },
});

const upload = multer({ storage });

// Tải ảnh lên
app.post("/photos/new", upload.single("photo"), async (request, response) => {
  try {
    if (!request.file) {
      return response.status(400).send("Bạn chưa chọn ảnh");
    }

    const photo = await Photo.create({
      file_name: request.file.filename,
      user_id: request.session.user._id,
    });

    response.status(201).json(photo);
  } catch (error) {
    response.status(500).send(error.message);
  }
});

// Các API cũ, chỉ sử dụng được khi đã đăng nhập
app.use("/api/user", UserRouter);
app.use("/api/photo", PhotoRouter);

app.get("/", (request, response) => {
  response.send({ message: "Hello from photo-sharing app API!" });
});

app.listen(process.env.PORT || 8081, () => {
  console.log("Server listening on port " + (process.env.PORT || 8081));
});