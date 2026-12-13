-- =============================================================
-- 悦音阁 音乐网站 · 数据库初始化脚本
-- 依据 server/control 下的 SQL 语句推导，字段顺序与 insert 语句一一对应
-- 用法：mysql -uroot -p < musicdb.sql
-- =============================================================

SET NAMES utf8mb4;
DROP DATABASE IF EXISTS `musicdb`;
CREATE DATABASE `musicdb` DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci;
USE `musicdb`;

-- 用户表
CREATE TABLE `users` (
  `user_id`    INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `user_name`  VARCHAR(50)  NOT NULL,
  `password`   VARCHAR(100) NOT NULL,
  `email`      VARCHAR(100) DEFAULT NULL,
  `avatar_url` VARCHAR(255) DEFAULT NULL,
  `age`        INT          DEFAULT NULL,
  `gender`     ENUM('男','女') DEFAULT NULL,
  `reg_time`   BIGINT       DEFAULT NULL COMMENT '注册时间，毫秒时间戳',
  `role`       VARCHAR(10)  NOT NULL DEFAULT 'user' COMMENT 'user / admin',
  `state`      TINYINT      NOT NULL DEFAULT 1 COMMENT '1 正常，0 禁用',
  PRIMARY KEY (`user_id`),
  UNIQUE KEY `uk_user_name` (`user_name`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 歌手分类
CREATE TABLE `singer_categories` (
  `category_id`   INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `category_name` VARCHAR(20) NOT NULL,
  PRIMARY KEY (`category_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 歌手
CREATE TABLE `singers` (
  `singer_id`    INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `singer_name`  VARCHAR(50) NOT NULL,
  `avatar_url`   VARCHAR(255) DEFAULT NULL,
  `category_id`  INT UNSIGNED DEFAULT NULL,
  `desc`         VARCHAR(1000) DEFAULT NULL COMMENT '歌手简介',
  `follow_count` INT NOT NULL DEFAULT 0,
  PRIMARY KEY (`singer_id`),
  KEY `idx_category` (`category_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 专辑
CREATE TABLE `albums` (
  `album_id`   INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `album_name` VARCHAR(100) NOT NULL,
  `cover_url`  VARCHAR(255) DEFAULT NULL,
  `date`       BIGINT DEFAULT NULL COMMENT '发行时间，毫秒时间戳',
  `singer_id`  INT UNSIGNED DEFAULT NULL,
  `desc`       VARCHAR(1000) DEFAULT NULL,
  PRIMARY KEY (`album_id`),
  KEY `idx_singer` (`singer_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 歌曲（列顺序与 control/back/music.js 的 insert 保持一致）
CREATE TABLE `musics` (
  `music_id`    INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `music_name`  VARCHAR(100) NOT NULL,
  `length`      INT NOT NULL DEFAULT 0 COMMENT '时长，秒',
  `album_id`    INT UNSIGNED DEFAULT NULL,
  `url`         VARCHAR(255) DEFAULT NULL COMMENT '音频文件名',
  `img_url`     VARCHAR(255) DEFAULT NULL COMMENT '封面文件名',
  `lyrics_url`  VARCHAR(255) DEFAULT NULL COMMENT '歌词文件名',
  `play_count`  INT NOT NULL DEFAULT 0,
  `click_count` INT NOT NULL DEFAULT 0,
  `public_time` BIGINT DEFAULT NULL,
  `size`        INT NOT NULL DEFAULT 0 COMMENT '文件大小，字节',
  PRIMARY KEY (`music_id`),
  KEY `idx_album` (`album_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 歌曲-歌手关联
CREATE TABLE `music_singer` (
  `music_id`  INT UNSIGNED NOT NULL,
  `singer_id` INT UNSIGNED NOT NULL,
  PRIMARY KEY (`music_id`,`singer_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- MV 分类
CREATE TABLE `mv_categories` (
  `category_id`   INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `category_name` VARCHAR(20) NOT NULL,
  PRIMARY KEY (`category_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- MV
CREATE TABLE `mv` (
  `mv_id`       INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `mv_name`     VARCHAR(100) NOT NULL,
  `play_count`  INT NOT NULL DEFAULT 0,
  `click_count` INT NOT NULL DEFAULT 0,
  `public_time` BIGINT DEFAULT NULL,
  `cover_url`   VARCHAR(255) DEFAULT NULL,
  `length`      INT NOT NULL DEFAULT 0 COMMENT '时长，秒',
  `size`        INT NOT NULL DEFAULT 0,
  `url`         VARCHAR(255) DEFAULT NULL COMMENT '视频文件名',
  `category_id` INT UNSIGNED DEFAULT NULL,
  PRIMARY KEY (`mv_id`),
  KEY `idx_category` (`category_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- MV-歌手关联
CREATE TABLE `mv_singer` (
  `mv_id`     INT UNSIGNED NOT NULL,
  `singer_id` INT UNSIGNED NOT NULL,
  PRIMARY KEY (`mv_id`,`singer_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 歌单分类
CREATE TABLE `playlist_categories` (
  `category_id`   INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `category_name` VARCHAR(20) NOT NULL,
  PRIMARY KEY (`category_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 歌单（9 列，与 do_new_playlist 的 insert 对应；user_id 为 NULL 表示官方歌单）
CREATE TABLE `playlists` (
  `playlist_id`   INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `playlist_name` VARCHAR(100) NOT NULL,
  `user_id`       INT UNSIGNED DEFAULT NULL,
  `create_time`   BIGINT DEFAULT NULL,
  `cover_url`     VARCHAR(255) DEFAULT NULL,
  `category_id`   INT UNSIGNED DEFAULT NULL,
  `desc`          VARCHAR(1000) DEFAULT NULL,
  `collect_count` INT NOT NULL DEFAULT 0,
  `status`        TINYINT NOT NULL DEFAULT 1,
  PRIMARY KEY (`playlist_id`),
  KEY `idx_user` (`user_id`),
  KEY `idx_category` (`category_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 歌单-歌曲关联
CREATE TABLE `playlist_music` (
  `playlist_id` INT UNSIGNED NOT NULL,
  `music_id`    INT UNSIGNED NOT NULL,
  PRIMARY KEY (`playlist_id`,`music_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 歌单-用户关联
CREATE TABLE `user_playlist` (
  `playlist_id` INT UNSIGNED NOT NULL,
  `user_id`     INT UNSIGNED NOT NULL,
  PRIMARY KEY (`playlist_id`,`user_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 收藏（歌曲 / 歌单 / MV 共用一张表，用空列区分）
CREATE TABLE `collections` (
  `collect_id`   INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `user_id`      INT UNSIGNED NOT NULL,
  `music_id`     INT UNSIGNED DEFAULT NULL,
  `playlist_id`  INT UNSIGNED DEFAULT NULL,
  `mv_id`        INT UNSIGNED DEFAULT NULL,
  `collect_time` BIGINT DEFAULT NULL,
  PRIMARY KEY (`collect_id`),
  KEY `idx_user` (`user_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 评论（歌曲 / MV 共用）
CREATE TABLE `comments` (
  `comment_id`   INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `user_id`      INT UNSIGNED NOT NULL,
  `music_id`     INT UNSIGNED DEFAULT NULL,
  `mv_id`        INT UNSIGNED DEFAULT NULL,
  `content`      VARCHAR(1000) NOT NULL,
  `comment_time` BIGINT DEFAULT NULL,
  `like_count`   INT NOT NULL DEFAULT 0,
  PRIMARY KEY (`comment_id`),
  KEY `idx_music` (`music_id`),
  KEY `idx_mv` (`mv_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 评论点赞
CREATE TABLE `comment_like` (
  `like_id`    INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `comment_id` INT UNSIGNED NOT NULL,
  `user_id`    INT UNSIGNED NOT NULL,
  `date`       BIGINT DEFAULT NULL,
  PRIMARY KEY (`like_id`),
  UNIQUE KEY `uk_comment_user` (`comment_id`,`user_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 播放历史（歌曲 / MV 共用）
CREATE TABLE `playhistory` (
  `history_id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `user_id`    INT UNSIGNED NOT NULL,
  `music_id`   INT UNSIGNED DEFAULT NULL,
  `mv_id`      INT UNSIGNED DEFAULT NULL,
  `date`       BIGINT DEFAULT NULL,
  PRIMARY KEY (`history_id`),
  KEY `idx_user` (`user_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 用户关注歌手
CREATE TABLE `user_singer` (
  `user_id`   INT UNSIGNED NOT NULL,
  `singer_id` INT UNSIGNED NOT NULL,
  PRIMARY KEY (`user_id`,`singer_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- =============================================================
-- 演示数据（仅用于验证页面能正常渲染，可随时清空）
-- =============================================================

INSERT INTO `users` (`user_id`,`user_name`,`password`,`email`,`avatar_url`,`age`,`gender`,`reg_time`,`role`,`state`) VALUES
  (1, 'admin', '123456', 'admin@example.com', 'avatar_1747905412796.jpg', 30, '男', 1718000000000, 'admin', 1),
  (2, 'test',  '123456', 'test@example.com',  'avatar_1719300669817.png', 22, '女', 1718000000000, 'user',  1);

INSERT INTO `singer_categories` (`category_id`,`category_name`) VALUES
  (1, '华语男歌手'), (2, '华语女歌手'), (3, '乐队组合');

INSERT INTO `singers` (`singer_id`,`singer_name`,`avatar_url`,`category_id`,`desc`,`follow_count`) VALUES
  (1, '林间风', 'avatar_1719300669817.png', 1, '独立唱作人，擅长民谣与城市流行。', 1200),
  (2, '苏晚',   'avatar_1719385415563.jpeg', 2, '清透嗓音，代表作《晚风信》。', 2030),
  (3, '昼夜乐队','avatar_1722432942238.png', 3, '三人编制摇滚组合，成立于 2019 年。', 860),
  (4, '陈屿',   'avatar_1747905412796.jpg', 1, '电子与人声融合的新生代制作人。', 640),
  (5, '白露',   'avatar_1719300669817.png', 2, '以极简编曲见长的独立女声。', 410);

INSERT INTO `albums` (`album_id`,`album_name`,`cover_url`,`date`,`singer_id`,`desc`) VALUES
  (1, '城市夜行',   'R-C.jpg', 1718000000000, 1, '记录城市夜晚的六首作品。'),
  (2, '晚风信',     'R-C.jpg', 1719000000000, 2, '关于夏天的第二张专辑。'),
  (3, '昼夜之间',   'R-C.jpg', 1720000000000, 3, '乐队首张全长专辑。');

INSERT INTO `musics` (`music_id`,`music_name`,`length`,`album_id`,`url`,`img_url`,`lyrics_url`,`play_count`,`click_count`,`public_time`,`size`) VALUES
  (1, '城市夜行', 245, 1, 'city-night.mp3',  'R-C.jpg', 'city-night.lrc',  12800, 640, 1718000000000, 0),
  (2, '末班地铁', 210, 1, 'last-train.mp3',  'R-C.jpg', 'last-train.lrc',   9200, 410, 1718100000000, 0),
  (3, '晚风信',   198, 2, 'night-letter.mp3','R-C.jpg', 'night-letter.lrc',15300, 720, 1719000000000, 0),
  (4, '晴天以后', 232, 2, 'after-rain.mp3',  'R-C.jpg', 'after-rain.lrc',   7600, 330, 1719100000000, 0),
  (5, '昼夜之间', 267, 3, 'day-and-night.mp3','R-C.jpg','day-and-night.lrc',11000, 500, 1720000000000, 0),
  (6, '回声',     205, 3, 'echo.mp3',        'R-C.jpg', 'echo.lrc',         5400, 260, 1720100000000, 0);

INSERT INTO `music_singer` (`music_id`,`singer_id`) VALUES
  (1,1),(2,1),(3,2),(4,2),(5,3),(6,3);

INSERT INTO `mv_categories` (`category_id`,`category_name`) VALUES
  (1, '官方 MV'), (2, '现场版');

INSERT INTO `mv` (`mv_id`,`mv_name`,`play_count`,`click_count`,`public_time`,`cover_url`,`length`,`size`,`url`,`category_id`) VALUES
  (1, '城市夜行（官方MV）', 8600, 420, 1718000000000, 'R-C.jpg', 245, 0, 'city-night.mp4', 1),
  (2, '昼夜之间（现场版）', 4300, 190, 1720000000000, 'R-C.jpg', 267, 0, 'day-and-night-live.mp4', 2);

INSERT INTO `mv_singer` (`mv_id`,`singer_id`) VALUES (1,1),(2,3);

INSERT INTO `playlist_categories` (`category_id`,`category_name`) VALUES
  (1, '推荐歌单'), (2, '流派'), (3, '场景');

INSERT INTO `playlists` (`playlist_id`,`playlist_name`,`user_id`,`create_time`,`cover_url`,`category_id`,`desc`,`collect_count`,`status`) VALUES
  (1, '深夜城市漫游', NULL, 1718000000000, 'R-C.jpg', 1, '适合夜间通勤的六首慢歌。', 320, 1),
  (2, '夏日民谣合集', NULL, 1718500000000, 'R-C.jpg', 2, '木吉他与海风。', 210, 1);

INSERT INTO `playlist_music` (`playlist_id`,`music_id`) VALUES
  (1,1),(1,2),(1,5),(2,3),(2,4),(2,6);

INSERT INTO `comments` (`comment_id`,`user_id`,`music_id`,`mv_id`,`content`,`comment_time`,`like_count`) VALUES
  (1, 2, 1, NULL, '前奏一出来就想起下班路上的路灯。', 1718200000000, 12),
  (2, 2, 3, NULL, '副歌部分太治愈了。', 1719200000000, 8);

INSERT INTO `user_singer` (`user_id`,`singer_id`) VALUES (2,1);

INSERT INTO `collections` (`collect_id`,`user_id`,`music_id`,`playlist_id`,`mv_id`,`collect_time`) VALUES
  (1, 2, 1, NULL, NULL, 1718200000000),
  (2, 2, NULL, 1, NULL, 1718300000000);

INSERT INTO `playhistory` (`history_id`,`user_id`,`music_id`,`mv_id`,`date`) VALUES
  (1, 2, 1, NULL, 1718200000000),
  (2, 2, NULL, 1, 1718300000000);
