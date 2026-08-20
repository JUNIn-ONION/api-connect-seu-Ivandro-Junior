const express = require('express');
const usuarioRoutes = require('./routes/usuarioRoutes');

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(usuarioRoutes);

app.get('/', (req, res) => {
  res.status(200).json({
    mensagem: 'API Connect em execução!'
  });
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
