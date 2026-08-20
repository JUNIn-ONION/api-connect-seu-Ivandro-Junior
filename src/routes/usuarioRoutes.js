const express = require('express');

const {
  listarUsuarios,
  cadastrarUsuario,
  buscarUsuarioPorId,
  atualizarUsuario,
  removerUsuario
} = require('../controllers/usuarioController');

const router = express.Router();

router.get('/usuarios', listarUsuarios);
router.post('/usuarios', cadastrarUsuario);
router.get('/usuarios/:id', buscarUsuarioPorId);
router.put('/usuarios/:id', atualizarUsuario);
router.delete('/usuarios/:id', removerUsuario);

module.exports = router;
