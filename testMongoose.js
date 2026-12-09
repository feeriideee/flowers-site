const mongoose = require('mongoose');
mongoose.connect('mongodb://127.0.0.1:27017/testMongoose2024');

var schema = mongoose.Schema({ name: String });

schema.methods.bloom = function () {
  console.log(this.name + ' расцвёл');
};

const Flower = mongoose.model('Flower', schema);

const bud = new Flower({ name: 'Подснежник' });

bud.save().then(() => {
  bud.bloom();
  mongoose.disconnect();
});