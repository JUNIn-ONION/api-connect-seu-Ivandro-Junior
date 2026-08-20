const { usuarios, gerarId } = require('../data/usuarios');

function listarUsuarios(req, res) {
  res.status(200).json({
    data: usuarios
  });
}

function cadastrarUsuario(req, res) {
  const { nome, email } = req.body;

  if (!nome || !email) {
    return res.status(400).json({
      error: 'Nome e e-mail são obrigatórios.'
    });
  }

  const novoUsuario = {
    id: gerarId(),
    nome,
    email
  };

  usuarios.push(novoUsuario);

  res.status(201).json({
    data: novoUsuario
  });
}

function buscarUsuarioPorId(req, res) {
  const id = Number(req.params.id);

  const usuario = usuarios.find(u => u.id === id);

  if (!usuario) {
    return res.status(404).json({
      error: 'Usuário não encontrado'
    });
  }

  res.status(200).json({
    data: usuario
  });
}

function atualizarUsuario(req, res) {
  const id = Number(req.params.id);
  const indice = usuarios.findIndex(u => u.id === id);

  if (indice === -1) {
    return res.status(404).json({
      error: 'Usuário não encontrado'
    });
  }

  const { nome, email } = req.body;

  if (!nome || !email) {
    return res.status(400).json({
      error: 'Nome e e-mail são obrigatórios.'
    });
  }

  usuarios[indice] = {
    ...usuarios[indice],
    nome,
    email
  };

  res.status(200).json({
    data: usuarios[indice]
  });
}

function removerUsuario(req, res) {
  const id = Number(req.params.id);
  const indice = usuarios.findIndex(u => u.id === id);

  if (indice === -1) {
    return res.status(404).json({
      error: 'Usuário não encontrado'
    });
  }

  usuarios.splice(indice, 1);

  res.status(204).send();
}

module.exports = {
  listarUsuarios,
  cadastrarUsuario,
  buscarUsuarioPorId,
  atualizarUsuario,
  removerUsuario
};
