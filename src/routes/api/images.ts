import express from 'express';

const images = express.Router();

images.get('/', (req, res) => {
  res.send('Images api route');
});

export default images;
