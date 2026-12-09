// Teste pequeno do server para o Render — login simples + painel
const express = require('express');
const app = express();
app.use(express.urlencoded({ extended: true }));

const USUARIO = process.env.USUARIO || 'luciano';
const SENHA = process.env.SENHA || 'teste123';

app.get('/', (req, res) => {
  res.send(`<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Servidor Teste</title>
  <style>body{font-family:Arial,sans-serif;background:#111;color:#fff;display:flex;align-items:center;justify-content:center;min-height:100vh;margin:0}form{background:#1e1e1e;padding:24px;border-radius:12px;width:300px}input,button{width:100%;padding:10px;margin-top:10px;border-radius:8px;border:1px solid #444;background:#222;color:#fff}button{background:#16a34a;border:0;font-weight:bold;cursor:pointer}</style></head>
  <body><form method="POST" action="/login"><h2>Luciano Servidor Teste</h2><p>Login para testar no Render</p><input name="usuario" placeholder="Usuário" required><input name="senha" type="password" placeholder="Senha" required><button>Entrar</button></form></body></html>`);
});

app.post('/login', (req, res) => {
  if (req.body.usuario === USUARIO && req.body.senha === SENHA) {
    res.send(`<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><title>Teste de Servidor Luciano</title><style>body{font-family:Arial,sans-serif;background:#111;color:#fff;padding:24px} .card{background:#1e1e1e;padding:20px;border-radius:12px;max-width:500px}</style></head>
    <body><div class="card"><h2>Funcionou, Luciano! ✅</h2><p>Login certo. O servidor está rodando.</p><p>Clientes: 2<br>Oportunidades: 1<br>Próximo passo: subir o servidor completo aqui.</p></div></body></html>`);
  } else {
    res.send('Usuário ou senha errados. <a href="/">Voltar</a>');
  }
});

const PORT = process.env.PORT || 10000;
app.listen(PORT, () => console.log('CRM teste rodando na porta ' + PORT));
