const http = require("http");

const PORT = 3000;

const dados = {
  alunos: [
    { id: 1, nome: "Fernanda Costa", idade: 17 },
    { id: 2, nome: "Rafael Nascimento", idade: 22 },
    { id: 3, nome: "Juliana Moraes", idade: 20 },
    { id: 4, nome: "Bruno Carvalho", idade: 19 },
  ],
  cursos: [
    { id: 1, curso: "Desenvolvimento Web" },
    { id: 2, curso: "Banco de Dados" },
    { id: 3, curso: "Redes de Computadores" },
    { id: 4, curso: "Programação Mobile" },
  ],
  professor: {
    nome: "Camila Rodrigues",
    disciplina: "Desenvolvimento Web",
    email: "camila.rodrigues@escola.edu.br",
  },
};

const server = http.createServer((req, res) => {
  // Habilita CORS para o frontend acessar a API
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Content-Type", "application/json; charset=utf-8");

  if (req.method !== "GET") {
    res.writeHead(405);
    res.end(JSON.stringify({ erro: "Método não permitido" }));
    return;
  }

  switch (req.url) {
    case "/":
      res.writeHead(200);
      res.end(JSON.stringify({ mensagem: "Bem-vindo à API da Escola" }));
      break;

    case "/alunos":
      res.writeHead(200);
      res.end(JSON.stringify(dados.alunos));
      break;

    case "/cursos":
      res.writeHead(200);
      res.end(JSON.stringify(dados.cursos));
      break;

    case "/professor":
      res.writeHead(200);
      res.end(JSON.stringify(dados.professor));
      break;

    default:
      res.writeHead(404);
      res.end(JSON.stringify({ erro: "Rota não encontrada" }));
  }
});

server.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
  console.log("Rotas disponíveis:");
  console.log(`  GET http://localhost:${PORT}/`);
  console.log(`  GET http://localhost:${PORT}/alunos`);
  console.log(`  GET http://localhost:${PORT}/cursos`);
  console.log(`  GET http://localhost:${PORT}/professor`);
});