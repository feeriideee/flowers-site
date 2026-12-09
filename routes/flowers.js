var express = require('express');
var router = express.Router();

/* Проверка маршрута /flowers */
router.get('/', function (req, res, next) {
  res.send('Новый маршрутизатор, для маршрутов, начинающихся с flowers');
});

/* Страница цветка: параметр nick из адреса */
router.get('/:nick', function (req, res, next) {
  res.send(req.params.nick);
});

module.exports = router;