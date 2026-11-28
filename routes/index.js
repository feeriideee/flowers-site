var express = require('express');
var router = express.Router();

/* GET home page. */
router.get('/', function(req, res, next) {
  res.render('index', { title: 'Express' });
});

/* Страница розы */
router.get('/roza', function(req, res, next) {
  res.render('flower', {
    title: "Роза",
    picture: "/images/roza.jpg",
    desc: "Роза считается королевой цветов. Бывает самых разных цветов и сортов, а у стебля есть шипы. Её дарят на свидания и праздники, а из лепестков делают духи и розовое масло."
  });
});

/* Страница тюльпана */
router.get('/tyulpan', function(req, res, next) {
  res.render('flower', {
    title: "Тюльпан",
    picture: "/images/tyulpan.jpg",
    desc: "Тюльпан — один из первых весенних цветов. Растёт из луковицы, цветёт в апреле и мае. Родиной тюльпанов считают Центральную Азию, а популярными они стали благодаря Голландии."
  });
});

/* Страница ромашки */
router.get('/romashka', function(req, res, next) {
  res.render('flower', {
    title: "Ромашка",
    picture: "/images/romashka.jpg",
    desc: "Ромашка — простой полевой цветок с белыми лепестками и жёлтой серединкой. Её используют в народной медицине, например, для чая и отваров, а в России она считается символом любви и верности."
  });
});

module.exports = router;