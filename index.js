import express, { response } from 'express';
import session from 'express-session';
import cookieParser from 'cookie-parser';

//cria servidor
const server = express();

//usar a sessão
server.use(session({
    secret: 'M1nh4Ch4v3S3cr3t4',
    resave: true,
    saveUninitialized: true,
    cookie: {
        secure: false,
        httpOnly: true,
        maxAge: 1000 * 60 * 15
    }
}));

//usar cookies
server.use(cookieParser());

//processa parâmetros da url
server.use(express.urlencoded({extended:true}));

//Variável Global para a Lista de Produtos
var listaProdutos = [];

//Página Inicial
server.get("/", estaAutenticado, (requisicao, resposta) => {
    resposta.write(`
        <html lang="pt-br">
        <head>
            <meta charset="utf-8">
            <meta name="viewport" content="width=device-width, initial-scale=1">
            <title>Página Inicial</title>
            <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/css/bootstrap.min.css" rel="stylesheet" integrity="sha384-sRIl4kxILFvY47J16cr9ZwB07vP4J8+LH7qKQnuqkuIAvNWLzeN8tE5YBujZqJLB" crossorigin="anonymous">
        </head>

        <body>
        <nav class="navbar navbar-expand-lg bg-body-tertiary py-2 px-5">
            <div class="container-fluid">
                <a class="navbar-brand" href="#">Menu</a>
                <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                <span class="navbar-toggler-icon"></span>
                </button>
                <div class="collapse navbar-collapse" id="navbarSupportedContent">
                    <ul class="navbar-nav me-auto mb-2 mb-lg-0">
                        <li class="nav-item dropdown">
                            <a class="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                                Cadastro
                            </a>
                            <ul class="dropdown-menu">
                                <li><a class="dropdown-item" href="/cadastro">Produtos</a></li>
                               
                                <li><hr class="dropdown-divider"></li>
                                <li><a class="dropdown-item" href="/listaProdutos">Produtos Cadastrados</a></li>
                            </ul>
                        </li>

                         <li class="nav-item dropdown">
                            <a class="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                                Minha Conta
                            </a>
                            <ul class="dropdown-menu">
                                <li><a class="dropdown-item" href="/login">Login</a></li>
                                
                                <li><hr class="dropdown-divider"></li>
                                <li><a class="dropdown-item" href="/logout">Logout</a></li>
                            </ul>
                        </li>
                    </ul>
                </div>
            </div>
         </nav>
            <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/js/bootstrap.bundle.min.js" integrity="sha384-FKyoEForCGlyvwx9Hj09JcYn3nv7wiPVlz7YYwJrWVcXK/BmnVDxM+D2scQbITxI" crossorigin="anonymous"></script>
        </body>
        </html>
    `);
    resposta.end();
});

//Página de cadastro de produtos
server.get('/cadastro', estaAutenticado, (requisicao, resposta) => {
    resposta.write(`
         <html lang="pt-br">
        <head>
            <meta charset="utf-8">
            <meta name="viewport" content="width=device-width, initial-scale=1">
            <title>Cadastro de Produtos</title>
            <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/css/bootstrap.min.css" rel="stylesheet" integrity="sha384-sRIl4kxILFvY47J16cr9ZwB07vP4J8+LH7qKQnuqkuIAvNWLzeN8tE5YBujZqJLB" crossorigin="anonymous">
        </head>

        <body>
        <div class="container mt-4">
            <div class="card p-4 shadow-sm">
                <h5 class="display-5 fw-normal text-center">Cadastro de Produtos </h5>
                <form action="/cadastro" method="POST">
                    
                    <div class="row mb-3">
                        <div class="col-md-4">
                            <label class="form-label" for="codigoBarra">Código de barras</label>
                            <input type="text" class="form-control" id="codigoBarra" name="codigoBarra">
                        </div>

                        <div class="col-md-8">
                            <label class="form-label" for="descricao">Descrição do produto</label>
                            <input type="text" class="form-control" id="descricao" name="descricao">
                        </div>
                    </div>

                    <div class="row mb-3">
                        <div class="col-md-6">
                            <label class="form-label" for="precoCusto">Preço de custo</label>
                            <input type="text" class="form-control" id="precoCusto" name="precoCusto">
                        </div>

                        <div class="col-md-6">
                            <label class="form-label" for="precoVenda">Preço de venda</label>
                            <input type="text" class="form-control" id="precoVenda" name="precoVenda">
                        </div>
                    </div>

                    <div class="row mb-3">
                        <div class="col-md-6">
                            <label class="form-label" for="quantidade">Quantidade em estoque</label>
                            <input type="number" class="form-control" id="quantidade" name="quantidade">
                        </div>
                        <div class="col-md-6">
                            <label class="form-label" for="dataValidade">Data de validade</label>
                            <input type="date" class="form-control" id="dataValidade" name="dataValidade">
                        </div>
                    </div>

                    <div class="row mb-3">
                        <div class="col-12">
                            <label class="form-label" for="nomeFabricante">Nome do fabricante</label>
                            <input type="text" class="form-control" id="nomeFabricante" name="nomeFabricante">
                        </div>
                    </div>

                    <button type="submit" class="btn btn-success fw-bold w-100 p-2 mt-3 mb-2">Cadastrar</button>
                    <a href="/" class="btn btn-primary w-100 p-2">Página Inicial</a>
                </form>
            </div>
        </div>  
        <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/js/bootstrap.bundle.min.js" integrity="sha384-FKyoEForCGlyvwx9Hj09JcYn3nv7wiPVlz7YYwJrWVcXK/BmnVDxM+D2scQbITxI" crossorigin="anonymous"></script>  
        </body>
        </html>
    `);
    resposta.end();
});

//Processa os dados do formulário
server.post("/cadastro", estaAutenticado, (requisicao, resposta) => {
    const codigoBarra = requisicao.body.codigoBarra;
    const descricao = requisicao.body.descricao;
    const precoCusto = requisicao.body.precoCusto;
    const precoVenda = requisicao.body.precoVenda;
    const quantidade = requisicao.body.quantidade;
    const dataValidade = requisicao.body.dataValidade;
    const nomeFabricante = requisicao.body.nomeFabricante;

    //impedir que um produto vazio seja cadastrado
    if (!codigoBarra || !descricao || !precoCusto || !precoVenda || !quantidade || !dataValidade || !nomeFabricante) {
        let html = `
         <html lang="pt-br">
        <head>
            <meta charset="utf-8">
            <meta name="viewport" content="width=device-width, initial-scale=1">
            <title>Cadastro de Produtos</title>
            <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/css/bootstrap.min.css" rel="stylesheet" integrity="sha384-sRIl4kxILFvY47J16cr9ZwB07vP4J8+LH7qKQnuqkuIAvNWLzeN8tE5YBujZqJLB" crossorigin="anonymous">
        </head>

        <body>
            <div class="container mt-4">
                <div class="card p-4 shadow-sm">
                    <h5 class="display-5 fw-normal text-center">Cadastro de Produtos </h5>
                    <form action="/cadastro" method="POST">
                        
                        <div class="row mb-3">
                            <div class="col-md-4">
                                <label class="form-label" for="codigoBarra">Código de barras</label>
                                <input type="text" class="form-control" id="codigoBarra" name="codigoBarra" value="${codigoBarra}">`;
                            if (!codigoBarra) {
                                html += `
                                <div class="alert alert-danger p-1" role="alert"> Campo obrigatório.</div>`;
                            }
                            html += `
                            </div>
                            
                            <div class="col-md-8">
                                <label class="form-label" for="descricao">Descrição do produto</label>
                                <input type="text" class="form-control" id="descricao" name="descricao" value="${descricao}">`;
                            if (!descricao) {
                                html += `
                                <div class="alert alert-danger p-1" role="alert"> Campo obrigatório.</div>`;
                            }
                            html += `
                            </div>
                        </div>

                        <div class="row mb-3">
                            <div class="col-md-6">
                                <label class="form-label" for="precoCusto">Preço de custo</label>
                                <input type="text" class="form-control" id="precoCusto" name="precoCusto" value="${precoCusto}">`;
                            if (!precoCusto) {
                                html += `
                                <div class="alert alert-danger p-1" role="alert"> Campo obrigatório.</div>`;
                            }
                            html += `
                            </div>

                            <div class="col-md-6">
                                <label class="form-label" for="precoVenda">Preço de venda</label>
                                <input type="text" class="form-control" id="precoVenda" name="precoVenda" value="${precoVenda}">`;
                            if (!precoVenda) {
                                html += `
                                <div class="alert alert-danger p-1" role="alert"> Campo obrigatório.</div>`;
                            }
                            html += `
                            </div>
                        </div>

                        <div class="row mb-3">
                            <div class="col-md-6">
                                <label class="form-label" for="quantidade">Quantidade em estoque</label>
                                <input type="number" class="form-control" id="quantidade" name="quantidade" value="${quantidade}">`;
                            if (!quantidade) {
                                html += `
                                <div class="alert alert-danger p-1" role="alert"> Campo obrigatório.</div>`;
                            }
                            html += `
                            </div>

                            <div class="col-md-6">
                                <label class="form-label" for="dataValidade">Data de validade</label>
                                <input type="date" class="form-control" id="dataValidade" name="dataValidade" value="${dataValidade}">`;
                            if (!dataValidade) {
                                html += `
                                <div class="alert alert-danger p-1" role="alert"> Campo obrigatório.</div>`;
                            }
                            html += `
                            </div>
                        </div>

                        <div class="row mb-3">
                            <div class="col-12">
                                <label class="form-label" for="nomeFabricante">Nome do fabricante</label>
                                <input type="text" class="form-control" id="nomeFabricante" name="nomeFabricante" value="${nomeFabricante}">`;
                            if (!nomeFabricante) {
                                html += `
                                <div class="alert alert-danger p-1" role="alert"> Campo obrigatório.</div>`;
                            }
                            html += `
                            </div>
                        </div>

                        <button type="submit" class="btn btn-success fw-bold w-100 p-2 mt-3 mb-2">Cadastrar</button>
                        <a href="/" class="btn btn-primary w-100 p-2">Página Inicial</a>
                    </form>
                </div>
            </div>  
            <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/js/bootstrap.bundle.min.js" integrity="sha384-FKyoEForCGlyvwx9Hj09JcYn3nv7wiPVlz7YYwJrWVcXK/BmnVDxM+D2scQbITxI" crossorigin="anonymous"></script>  
        </body>
        </html>`;

        resposta.write(html);
        resposta.end();
    }

    else{
        listaProdutos.push(
            {
                "codigoBarra": codigoBarra,
                "descricao": descricao,
                "precoCusto": precoCusto,
                "precoVenda": precoVenda,
                "quantidade": quantidade,
                "dataValidade": dataValidade,
                "nomeFabricante": nomeFabricante
            }
        );

        resposta.redirect("/listaProdutos");
    }
});


//Página de listagem de produtos
server.get('/listaProdutos', estaAutenticado, (requisicao, resposta) => {

    const ultimoAcesso = requisicao.cookies?.ultimoAcesso || "Nunca acessou.";

    resposta.write(`
         <html lang="pt-br">
        <head>
            <meta charset="utf-8">
            <meta name="viewport" content="width=device-width, initial-scale=1">
            <title>Produtos Cadastrados</title>
            <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/css/bootstrap.min.css" rel="stylesheet" integrity="sha384-sRIl4kxILFvY47J16cr9ZwB07vP4J8+LH7qKQnuqkuIAvNWLzeN8tE5YBujZqJLB" crossorigin="anonymous">
        </head>    

        <body>
            <div class="container">
              <h5 class="display-5 fw-normal text-center">Produtos Cadastrados </h5>
                    <table class="table table-striped table-hover table-bordered">
                        <thead>
                            <tr>
                                <th scope="col">Código de Barra</th>
                                <th scope="col">Descrição</th>
                                <th scope="col">Preço de Custo</th>
                                <th scope="col">Preço de Venda</th>
                                <th scope="col">Quantidade</th>
                                <th scope="col">Data de Validade</th>
                                <th scope="col">Nome do Fabricante</th>
                            </tr>
                        </thead>
                        <tbody>`);

    for (let i = 0; i < listaProdutos.length; i++) {
        const produto = listaProdutos[i];
        resposta.write(`
             <tr>
                <td>${produto.codigoBarra}</td>
                <td>${produto.descricao}</td>
                <td>${produto.precoCusto}</td>
                <td>${produto.precoVenda}</td>
                <td>${produto.quantidade}</td>
                <td>${produto.dataValidade}</td>
                <td>${produto.nomeFabricante}</td>
            </tr>      
        `);
    }

    resposta.write(`
                        </tbody>
                    </table>
                    <a href="/cadastro" class="btn btn-success fw-bold w-100 p-2 mb-2">Continuar cadastrando</a>
                    <a href="/" class="btn btn-primary fw-bold w-100 p-2">Página Inicial</a>
                    <p class="mt-5 mb-3 text-body-secondary">Último acesso do usuário: ${ultimoAcesso}</p>
            </div>
            <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/js/bootstrap.bundle.min.js" integrity="sha384-FKyoEForCGlyvwx9Hj09JcYn3nv7wiPVlz7YYwJrWVcXK/BmnVDxM+D2scQbITxI" crossorigin="anonymous"></script>
        </body>
        </html> 
    `);
    resposta.end();
});



//Página de Login
server.get('/login', (requisicao, resposta) => {
    resposta.write(`
        <html lang="pt-br">
            <head>
                <meta charset="utf-8">
                <meta name="viewport" content="width=device-width, initial-scale=1">
                <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/css/bootstrap.min.css" rel="stylesheet">
                <link href="https://getbootstrap.com/docs/5.3/assets/css/docs.css" rel="stylesheet">
                <title>Página de Login</title>
                <script defer src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/js/bootstrap.bundle.min.js"></script>
            </head>

            <body class="p-3 m-0 border-0 bd-example m-0 border-0">
               <div class="container w-50">
                    <form action="/login" method="POST">
                    <div class="row">
                        <h1 class="text-center fw-bold">LOGIN</h1>
                        <h6 class="display-6 text-center">Por favor realize o Login para acessar a aplicação.</h6>
                    </div>

                    <div class="mb-3">
                        <label for="email" class="form-label">Email:</label>
                        <input type="email" class="form-control" id="email" aria-describedby="emailHelp" name="email">
                    </div>

                    <div class="mb-3">
                        <label for="senha" class="form-label">Senha:</label>
                        <input type="password" class="form-control" id="senha" name="senha">
                    </div>

                    <button type="submit" class="btn btn-success w-100 fw-bold mb-2"> Entrar </button>
                    <a href="/" class="btn btn-primary w-100">Página Inicial</a>
                    </form>
                </div>
            </body>
            </html>
    `);
    resposta.end();
});

//Validação
server.post('/login', (requisicao, resposta) =>  {
    const email = requisicao.body.email;
    const senha = requisicao.body.senha;

    //Validação estática
    if (email == "admin@teste.com.br" && senha == "admin") {
        requisicao.session.logado = true;       //cria na sessão do usuário a informação de que ele está logado.

        const dataUltimoAcesso = new Date();
        resposta.cookie("ultimoAcesso", dataUltimoAcesso.toLocaleString(), {maxAge: 1000 * 60 * 60 * 24 * 30, httpOnly: true});

        resposta.redirect('/');
    }

    else {
        resposta.write(`
            <html lang="pt-br">
            <head>
                <meta charset="utf-8">
                <meta name="viewport" content="width=device-width, initial-scale=1">
                <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/css/bootstrap.min.css" rel="stylesheet">
                <link href="https://getbootstrap.com/docs/5.3/assets/css/docs.css" rel="stylesheet">
                <title>Página de Login</title>
                <script defer src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/js/bootstrap.bundle.min.js"></script>
            </head>

            <body class="p-3 m-0 border-0 bd-example m-0 border-0">
               <div class="container w-50">
                    <form action="/login" method="POST">
                    <div class="row">
                        <h1 class="text-center fw-bold">LOGIN</h1>
                        <h6 class="display-6 text-center">Por favor realize o Login para acessar a aplicação.</h6>
                    </div>

                    <div class="mb-3">
                        <label for="email" class="form-label">Email:</label>
                        <input type="email" class="form-control" id="email" aria-describedby="emailHelp" name="email">
                    </div>

                    <div class="mb-3">
                        <label for="senha" class="form-label">Senha:</label>
                        <input type="password" class="form-control" id="senha" name="senha">
                    </div>
                    
                    <span>
                        <p class="text-danger">Email ou senha inválidos.</p>
                    </span>

                    <button type="submit" class="btn btn-success w-100 fw-bold mb-2"> Entrar </button>
                    <a href="/" class="btn btn-primary w-100">Página Inicial</a>
                    </form>
                </div>
            </body>
            </html>
        `);
        resposta.end();
    }
});

//Logout.
server.get('/logout', (requisicao, resposta) => {
    requisicao.session.destroy();
    resposta.redirect('/login');
});


//Middleware
function estaAutenticado(requisicao, resposta, proximo) {
    if (requisicao.session?.logado) {
        proximo();
    }

    else {
        resposta.redirect('/login');
    }
};

//servidor escutando
const port = process.env.PORT || 3000;
server.listen(port, () => {
    console.log(`Servidor escutando na porta ${port}`);
});