var express = require('express');
var router = express.Router();

/* GET home page. */
router.get('/', function(req, res, next) {
  res.render('index', { title: 'Express' });
});

/* Страница розы */
router.get('/roza', function(req, res, next) {
  res.send("<h1>Страница розы</h1>");
});

/* Страница тюльпана */
router.get('/tyulpan', function(req, res, next) {
  res.send("<h1>Страница тюльпана</h1>");
});

/* Страница ромашки */
router.get('/romashka', function(req, res, next) {
  res.send("<h1>Страница ромашки</h1>");
});

module.exports = router;
