var express = require('express');
var router = express.Router();
var fs = require('fs');
const path = require('path');
/* GET home page. */
router.get('/', function (req, res, next) {
  res.render('index', { title: '悦音阁-文件服务器' });
});

router.delete('/file',  (req, res)=> {
  const { file_name, type } = req.query
  switch (type) {
    case 'music':
      fs.rm(path.join(__dirname, '../public/media/musics', file_name), (err) => {
        if (err)
          res.send({ code: 500, message: err.message })
        else
          res.send({ code: 200, message: "删除成功" })
      })
      break;
    case 'lyric':
      fs.rm(path.join(__dirname, '../public/media/lyrics', file_name), (err) => {
        if (err)
          res.send({ code: 500, message: err.message })
        else
          res.send({ code: 200, message: "删除成功" })
      })
      break;
    case 'image':
      fs.rm(path.join(__dirname, '../public/media/images', file_name), (err) => {
        if (err)
          res.send({ code: 500, message: err.message })
        else
          res.send({ code: 200, message: "删除成功" })
      })
      break;
    default:
      res.send({ code: 401, message: 'type类型错误' })
      break;
  }
});

module.exports = router;
