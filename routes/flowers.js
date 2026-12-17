var express = require('express');
var router = express.Router();
var Flower = require('../models/flower').Flower;
var checkAuth = require("../middlewares/checkAuth.js");

/* Проверка маршрута /flowers */
router.get('/', function (req, res, next) {
  res.send('Новый маршрутизатор, для маршрутов, начинающихся с flowers');
});

/* Страница цветка */
router.get('/:nick', checkAuth, async function (req, res, next) {
  var flowers = await Flower.find({ nick: req.params.nick });
  console.log(flowers);
  if (!flowers.length) return next(new Error("Нет такого цветка в каталоге"));
  var flower = flowers[0];
  res.render('flower', {
    title: flower.title,
    picture: flower.avatar,
    desc: flower.desc
  });
});

module.exports = router;