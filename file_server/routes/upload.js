var express = require('express');
var router = express.Router();
const { do_upload } = require('../control/upload')
const multer = require('multer')
const path = require('path')
// 配置 multer 上传图片
const storage1 = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, './public/media/images'); // 指定文件保存的路径
  },
  filename: (req, file, cb) => {
    cb(null, `cover_${Date.now()}${path.parse(file.originalname).ext}`); //avatar_ + 时间戳
  }
});
const fileFilter1 = (req, file, cb) => {
  if (file.mimetype.startsWith('image/')) {
    cb(null, true)
  } else cb(new Error("仅支持上传图片"))
}
const upload1 = multer({
  storage: storage1,
  limits: { fieldSize: 4194304 }, //设置限制为4MB
  fileFilter: fileFilter1
});


// 配置 multer 上传歌曲
const storage2 = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, './public/media/musics'); // 指定文件保存的路径
  },
  filename: (req, file, cb) => {
    cb(null, `music_${Date.now()}${path.parse(file.originalname).ext}`); //avatar_ + 时间戳
  }
});
const fileFilter2 = (req, file, cb) => {
  if (file.mimetype.startsWith('audio/')) {
    cb(null, true)
  } else cb(new Error("仅支持上传音频"))
}
const upload2 = multer({
  storage: storage2,
  limits: { fieldSize: 15 * 1024 * 1024 }, //设置限制为15MB
  fileFilter: fileFilter2
});

// 配置 multer 上传歌词
const storage3 = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, './public/media/lyrics'); // 指定文件保存的路径
  },
  filename: (req, file, cb) => {
    cb(null, `lyric_${Date.now()}${path.parse(file.originalname).ext}`); //lyrics_ + 时间戳
  }
});
const fileFilter3 = (req, file, cb) => {
  if (file.mimetype.startsWith('text/')) {
    cb(null, true)
  } else cb(new Error("仅支持上传文本"))
}
const upload3 = multer({
  storage: storage3,
  limits: { fieldSize: 15 * 1024 * 1024 }, //设置限制为15MB
  fileFilter: fileFilter3
});

router.post('/image', upload1.single("cover"), do_upload);

router.post('/music', upload2.single('music'), do_upload)

router.post('/lyric', upload3.single('lyric'), do_upload)

router.use((err, req, res, next) => {
  res.send(
    {
      code: 500,
      message: err.message
    }
  )
})

module.exports = router;
