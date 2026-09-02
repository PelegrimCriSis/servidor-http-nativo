const http = require('http');
const { URL } = require('url');

let tarefas = [
  { titulo: 'Estudar Node.js' },
  { titulo: 'Fazer exercícios da disciplina' }
];

const server = http.createServer((req, res) => {
  console.log(`${req.method} ${req.url}`);

  const urlObj = new URL(req.url, `http://${req.headers.host}`);
  const pathname = urlObj.pathname;

  if (req.method === 'GET' && pathname === '/') {
    res.statusCode = 200;
    res.setHeader('Content-Type', 'text/plain; charset=utf-8');
    res.end('Bem-vindo à página inicial!');
    return;
  }

  if (req.method === 'GET' && pathname === '/contato') {
    res.statusCode = 200;
    res.setHeader('Content-Type', 'text/plain; charset=utf-8');
    res.end('Página de contato: contato@exemplo.com');
    return;
  }

  if (req.method === 'GET' && pathname === '/produtos') {
    res.statusCode = 200;
    res.setHeader('Content-Type', 'text/plain; charset=utf-8');
    res.end('Lista de produtos disponíveis.');
    return;
  }

  if (req.method === 'GET' && pathname === '/status') {
    res.statusCode = 200;
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify({ status: 'ok' }));
    return;
  }

  if (req.method === 'GET' && pathname === '/tarefas/busca') {
    const titulo = urlObj.searchParams.get('titulo');
    const resultado = titulo
      ? tarefas.filter(t => t.titulo.toLowerCase().includes(titulo.toLowerCase()))
      : [];
    res.statusCode = 200;
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify(resultado));
    return;
  }

  if (req.method === 'GET' && pathname === '/tarefas') {
    res.statusCode = 200;
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify(tarefas));
    return;
  }

  if (req.method === 'POST' && pathname === '/tarefas') {
    let body = '';
    req.on('data', (chunk) => {
      body += chunk.toString();
    });
    req.on('end', () => {
      try {
        const dados = JSON.parse(body);
        tarefas.push(dados);
        res.statusCode = 201;
        res.setHeader('Content-Type', 'application/json');
        res.end(JSON.stringify({ mensagem: 'Tarefa criada com sucesso', tarefa: dados }));
      } catch (erro) {
        res.statusCode = 400;
        res.setHeader('Content-Type', 'application/json');
        res.end(JSON.stringify({ erro: 'Corpo da requisição inválido. Envie um JSON válido.' }));
      }
    });
    return;
  }

  if (req.method === 'DELETE' && pathname === '/tarefas') {
    const index = Number(urlObj.searchParams.get('index'));
    if (Number.isInteger(index) && index >= 0 && index < tarefas.length) {
      const removida = tarefas.splice(index, 1)[0];
      res.statusCode = 200;
      res.setHeader('Content-Type', 'application/json');
      res.end(JSON.stringify({ mensagem: 'Tarefa removida com sucesso', tarefa: removida }));
    } else {
      res.statusCode = 400;
      res.setHeader('Content-Type', 'application/json');
      res.end(JSON.stringify({ erro: 'Índice inválido. Informe ?index=N com um número existente na lista.' }));
    }
    return;
  }

  res.statusCode = 404;
  res.setHeader('Content-Type', 'application/json');
  res.end(JSON.stringify({ erro: 'Rota não encontrada' }));
});

const PORT = 3000;
server.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
