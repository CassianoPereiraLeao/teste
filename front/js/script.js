async function getUsers() {
    let users = await fetch("http://localhost:5000/api/user");

    let div = document.getElementById("ColocarUsers");
    let data = await users.json();

    div.innerHTML = "";

    data.users.forEach(element => {
        let ul = document.createElement("ul");
        let li = document.createElement("li");
        li.textContent = `Nome ${element.nome}`;

        let liEmail = document.createElement("li");
        liEmail.textContent = `Email ${element.email}`;
        ul.appendChild(li);
        ul.appendChild(liEmail);

        div.appendChild(ul);
    });
}

async function getUser() {
    // let input = document.getElementById("pegarUsuario").value;

    let input = JSON.parse(sessionStorage.getItem("session"));

    let users = await fetch(`http://localhost:5000/api/users/user/?id=${input.user.user[0].id}`);
    let data = await users.json();
    let div = document.getElementById("ColocarUsers");

    let user = data.user[0];
    div.innerHTML = `Nome: ${user.nome}`;
}

async function createUser() {
    let nome = document.querySelector("#nome").value;
    let senha = document.querySelector("#password").value;
    let email = document.querySelector("#email").value;
    let cnpj = document.querySelector("#cnpj").value;
    let cep = document.querySelector("#cep").value;
    let numeroDoTelefone = document.querySelector("#numeroDoTelefone").value;
    let numeroDaResidencia = document.querySelector("#numeroDaResidencia").value;
    let representante = document.querySelector("#representante").value;
    let descricao = document.getElementById("descricao").value;
    await fetch("http://localhost:5000/api/users/create", {
        method: "POST",
        body: JSON.stringify({
            nome,
            senha,
            email,
            cnpj,
            cep,
            numeroDoTelefone,
            numeroDaResidencia,
            representante,
            descricao
        }),
        headers: {
            "Content-Type": "application/json"
        }
    });
}

async function login() {
    let emailLogin = document.getElementById("emailLogin").value;
    let senhaLogin = document.getElementById("senhaLogin").value;

    await fetch("http://localhost:5000/api/users/login", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            email: emailLogin,
            senha: senhaLogin
        })
    })
    .then(res => res.json())
    .then(data => {
        sessionStorage.setItem("session", JSON.stringify(data, null, 2))
        console.log(data);
    });
}

async function update() {
    let session = JSON.parse(sessionStorage.getItem("session"));
    let userInfo = session.user.user[0];
    let nomeOng = document.getElementById("nomeOng").value;
    let senhaOng = document.getElementById("senhaOng").value;
    let telOng = document.getElementById("telOng").value;

    await fetch(`http://localhost:5000/api/users/${userInfo.id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            nome: nomeOng,
            senha: senhaOng,
            email: userInfo.email,
            cnpj: userInfo.cnpj,
            cep: userInfo.cep,
            numeroDoTelefone: telOng,
            numeroDaResidencia: userInfo.numeroDaResidencia,
            representante: userInfo.representante,
            descricao: userInfo.descricao
        })
    })
    .then(res => res.json())
    .then(data => console.log(data));
}

async function deleted() {
    let session = JSON.parse(sessionStorage.getItem("session"));
    let userId = session.user.user[0].id;

    await fetch(`http://localhost:5000/api/users/?id=${userId}`, {
        method: "DELETE",
        headers: {
            "Content-Type": "application/json"
        }
    });
}
