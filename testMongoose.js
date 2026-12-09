const mongoose = require('mongoose');
mongoose.connect('mongodb://127.0.0.1:27017/testMongoose2024');

const Flower = mongoose.model('Flower', { name: String });

const bud = new Flower({ name: 'Подснежник' });

bud.save().then(() => {
  console.log('Цветок сохранён');
  mongoose.disconnect();
});