const express = require('express');
const path = require('path');
const izinController = require('../controllers/izinController')
const izinRoutes = express.Router();

// View route
izinRoutes.get("/view", (req, res) => {
  const filePath = path.join(__dirname, "..", "htmlbukutamu", "izin.html");
  res.sendFile(filePath);
});

// CRUD routes
izinRoutes.get('/', izinController.getIzin);
izinRoutes.post('/', izinController.createIzin);
izinRoutes.get('/:izinId', izinController.getIzinById);
izinRoutes.put('/:izinId', izinController.updateIzinById);
izinRoutes.delete('/:izinId', izinController.deleteIzinById);

module.exports = { izinRoutes };