const mongoose = require('mongoose');
mongoose.connect('mongodb://127.0.0.1:27017/testMongoose2024');

var Flower = require('./models/flower.js').Flower;

// Создаем ОДИН объект с обязательным полем nick
var flower = new Flower({
  title: "Лилия",
  nick: "liliya"
});

// Сохраняем именно его
flower.save()
  .then(() => console.log('Сохранено'))
  .catch((err) => console.log(err.message))
  .finally(() => mongoose.disconnect());