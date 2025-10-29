// =================================================================
// 1. MÓDULO DE TEMPLATES (Conteúdo das Views)
// =================================================================

const templates = {
  // 1.1 TEMPLATE: HOME
  home: {
    title: "Início - ONG Esperança",
    content: `
            <section class="hero">
                <figure>
                    <img src="./img/banner.jpg" alt="Grupo de pessoas ajudando em um projeto social"/>
                    <figcaption>Juntos, podemos fazer a diferença</figcaption>
                </figure>
                <div class="hero-text">
                    <h2>Transforme vidas com solidariedade</h2>
                    <p>Participe dos nossos projetos e ajude quem mais precisa.</p>
                    <a href="#/cadastro" class="btn nav-link" data-path="cadastro">Participe Agora</a>
                </div>
            </section>
            
            <section class="card">
                <h2>Quem Somos</h2>
                <p>
                    A <strong>ONG Esperança</strong> é uma organização sem fins lucrativos
                    que atua em projetos sociais nas áreas de <em>educação</em>,
                    <em>meio ambiente</em> e <em>inclusão social</em>, com o objetivo de
                    transformar vidas e construir um futuro melhor.
                </p>
            </section>
        
            <section class="card">
                <h2>Nossa Missão</h2>
                <p>
                    Promover o desenvolvimento sustentável e o bem-estar social por meio
                    da solidariedade e da união de pessoas comprometidas com o bem comum.
                </p>
            </section>
        
            <section class="card">
                <h2>Como Ajudar</h2>
                <p>
                    Você pode contribuir tornando-se voluntário ou realizando uma doação.
                    Toda ajuda é bem-vinda e faz diferença!
                </p>
                <a href="#/cadastro" class="btn nav-link" data-path="cadastro">Quero Ser Voluntário</a>
            </section>
        
            <section class="contato">
                <h2>Fale Conosco</h2>
                <address>
                    <p><strong>Email:</strong> contato@ongesperanca.org</p>
                    <p><strong>Telefone:</strong> (11) 99999-9999</p>
                    <p><strong>Endereço:</strong> Rua das Flores, 123 — São Paulo</p>
                </address>
            </section>
        `,
  },

  // 1.2 TEMPLATE: PROJETOS
  projetos: {
    title: "Projetos - ONG Esperança",
    content: `
            <section>
                <h2>Nossos Projetos</h2>
                <p>
                    A ONG Esperança realiza diversas ações voltadas para o bem-estar e o
                    desenvolvimento social de comunidades carentes. Conheça alguns dos
                    nossos principais projetos abaixo:
                </p>

                <div class="cards-area">
                    <article class="card">
                        <img src="./img/projeto-horta.jpg" alt="Projeto Alimentar" />
                        <h3>🍽️ Projeto Alimentar</h3>
                        <p>
                            Oferecemos refeições gratuitas para famílias em situação de
                            vulnerabilidade. O projeto conta com doações de alimentos e o
                            apoio de voluntários que ajudam na preparação e entrega das
                            marmitas.
                        </p>
                    </article>

                    <article class="card">
                        <img src="./img/educacao.jpg" alt="Educação para Todos" />
                        <h3>📚 Educação para Todos</h3>
                        <p>
                            Promovemos aulas de reforço escolar, alfabetização de adultos e
                            oficinas culturais para crianças e jovens. Nosso objetivo é abrir
                            portas para um futuro com mais oportunidades.
                        </p>
                    </article>

                    <article class="card">
                        <img src="./img/acolher.jpg" alt="Acolher é Cuidar" />
                        <h3>🏠 Acolher é Cuidar</h3>
                        <p>
                            Damos suporte a famílias desabrigadas e em risco social,
                            oferecendo roupas, orientação e encaminhamento a programas
                            sociais.
                        </p>
                    </article>
                </div>
            </section>

            <section class="grid">
                <div class="card col-6">
                    <h2>Seja Voluntário</h2>
                    <p>
                        Você pode se juntar a nós! Seja ajudando na distribuição de
                        alimentos, nas aulas ou em atividades comunitárias.
                    </p>
                    <a href="#/cadastro" class="btn nav-link" data-path="cadastro">Quero me cadastrar</a>
                </div>

                <div class="card col-6">
                    <h2>Doações</h2>
                    <p>
                        Aceitamos doações em alimentos, roupas, materiais escolares e também
                        contribuições financeiras. Cada ajuda é essencial para continuar
                        nossos projetos.
                    </p>
                    <address>
                        <p><strong>Pix:</strong> doacoes@ongesperanca.org</p>
                        <p><strong>Banco:</strong> Agência 0001 — Conta 12345-6</p>
                        <p><strong>Endereço:</strong> Rua das Flores, 123 — São Paulo</p>
                    </address>
                </div>
            </section>
        `,
  },

  // 1.3 TEMPLATE: CADASTRO
  cadastro: {
    title: "Cadastro - ONG Esperança",
    content: `
            <section class="card">
                <div class="cadastro-content">
                    <div class="cadastro-imagem">
                        <img src="./img/voluntarios.jpg" alt="Voluntários ajudando em comunidade"/>
                    </div>
                    <div class="cadastro-form">
                        <h2>Cadastro de Voluntário</h2>
                        <p>Preencha seus dados para participar dos nossos projetos sociais.</p>
                        
                        <form id="cadastro-form">
                            <fieldset>
                                <legend>Informações Pessoais</legend>

                                <label for="nome">Nome Completo *</label>
                                <input type="text" id="nome" name="nome" data-validation="required|min:5" />
                                <small class="error-message" data-for="nome"></small>

                                <label for="cpf">CPF *</label>
                                <input type="text" id="cpf" name="cpf" maxlength="14" placeholder="000.000.000-00" data-validation="required|cpf" />
                                <small class="error-message" data-for="cpf"></small>

                                <label for="data-nascimento">Data de Nascimento *</label>
                                <input type="date" id="data-nascimento" name="data-nascimento" data-validation="required|date" />
                                <small class="error-message" data-for="data-nascimento"></small>
                            </fieldset>

                            <fieldset>
                                <legend>Contato</legend>

                                <label for="email">E-mail *</label>
                                <input type="email" id="email" name="email" data-validation="required|email" />
                                <small class="error-message" data-for="email"></small>

                                <label for="telefone">Telefone *</label>
                                <input type="text" id="telefone" name="telefone" maxlength="15" placeholder="(00) 00000-0000" data-validation="required|phone" />
                                <small class="error-message" data-for="telefone"></small>
                            </fieldset>

                            <fieldset>
                                <legend>Endereço</legend>

                                <label for="endereco">Endereço *</label>
                                <input type="text" id="endereco" name="endereco" data-validation="required" />
                                <small class="error-message" data-for="endereco"></small>

                                <label for="cep">CEP *</label>
                                <input type="text" id="cep" name="cep" maxlength="9" placeholder="00000-000" data-validation="required|cep" />
                                <small class="error-message" data-for="cep"></small>

                                <label for="cidade">Cidade *</label>
                                <input type="text" id="cidade" name="cidade" data-validation="required" />
                                <small class="error-message" data-for="cidade"></small>

                                <label for="estado">Estado *</label>
                                <input type="text" id="estado" name="estado" maxlength="2" placeholder="SP" data-validation="required|state" />
                                <small class="error-message" data-for="estado"></small>
                            </fieldset>

                            <button type="submit" class="btn">Enviar Cadastro</button>
                        </form>
                    </div>
                </div>
            </section>
        `,
  },
};

// =================================================================
// 2. MÓDULO DE VALIDAÇÃO DE FORMULÁRIO (Funcionalidade Específica)
// =================================================================

/**
 * Funções de validação específicas (Lógica de Consistência)
 */
const validationRules = {
  required: (value) => value.trim() !== "",
  min: (value, length) => value.trim().length >= parseInt(length),
  email: (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value),
  cpf: (value) => value.replace(/\D/g, "").length === 11,
  phone: (value) => value.replace(/\D/g, "").length >= 10,
  cep: (value) => value.replace(/\D/g, "").length === 8,
  state: (value) => value.trim().length === 2 && /^[a-zA-Z]{2}$/.test(value),
  date: (value) => {
    const today = new Date().toISOString().split("T")[0];
    return value !== "" && value <= today;
  },
};

/**
 * Objeto com mensagens de erro (Aviso ao Usuário)
 */
const errorMessages = {
  required: (field) => `O campo ${field} é obrigatório.`,
  min: (field, length) =>
    `O campo ${field} deve ter no mínimo ${length} caracteres.`,
  email: () => "O e-mail inserido não é válido.",
  cpf: () => "O CPF está incompleto ou inválido.",
  phone: () => "O telefone inserido está incompleto.",
  cep: () => "O CEP está incompleto ou inválido.",
  state: () => "O campo Estado deve ter 2 letras (Ex: SP).",
  date: () => "Data de nascimento inválida ou futura.",
};

/**
 * Valida o formulário
 * @param {HTMLFormElement} formElement -
 * @returns {boolean}
 */
function validateForm(formElement) {
  let isValid = true;
  const fields = formElement.querySelectorAll("[data-validation]");

  fields.forEach((input) => {
    const validations = input.getAttribute("data-validation").split("|");
    const fieldName = input.id.charAt(0).toUpperCase() + input.id.slice(1);
    let error = "";

    // 1. Limpa a mensagem de erro anterior
    const errorElement = formElement.querySelector(
      `small[data-for="${input.id}"]`
    );
    if (errorElement) {
      errorElement.textContent = "";
      input.style.borderColor = "";
    }

    // 2. Executa as validações
    for (const validation of validations) {
      let [rule, param] = validation.split(":");
      const value = input.value;

      if (validationRules[rule] && !validationRules[rule](value, param)) {
        error = errorMessages[rule]
          ? errorMessages[rule](fieldName, param)
          : "Campo inválido.";
        isValid = false;
        break;
      }
    }

    // 4. Exibe o aviso ao usuário (visual feedback)
    if (errorElement && error) {
      errorElement.textContent = error;
      input.style.borderColor = "red";
    }
  });

  return isValid;
}

// =================================================================
// 3. MÓDULO DE MANIPULAÇÃO DE DOM E EVENTOS
// =================================================================

const appContent = document.getElementById("app-content");
const pageTitle = document.getElementById("page-title");
const mobileToggle = document.getElementById("mobile");
const navDropdown = document.querySelector("nav.desktop ul");
const navLinks = document.querySelectorAll(".nav-link");
const successModal = document.getElementById("success-modal");

/**
 * Função para fechar o Modal
 */
window.closeModal = function () {
  successModal.classList.remove("active");
};

/**
 * Aplica as máscaras de input (mantidas do seu código original)
 */
function applyInputMasks() {
  const cpfInput = document.getElementById("cpf");
  const telefoneInput = document.getElementById("telefone");
  const cepInput = document.getElementById("cep");

  if (cpfInput) {
    cpfInput.oninput = () => {
      cpfInput.value = cpfInput.value
        .replace(/\D/g, "")
        .replace(/(\d{3})(\d)/, "$1.$2")
        .replace(/(\d{3})(\d)/, "$1.$2")
        .replace(/(\d{3})(\d{1,2})$/, "$1-$2");
    };
  }

  if (telefoneInput) {
    telefoneInput.oninput = () => {
      telefoneInput.value = telefoneInput.value
        .replace(/\D/g, "")
        .replace(/^(\d{2})(\d)/g, "($1) $2")
        .replace(/(\d{5})(\d{4})$/, "$1-$2");
    };
  }

  if (cepInput) {
    cepInput.oninput = () => {
      cepInput.value = cepInput.value
        .replace(/\D/g, "")
        .replace(/(\d{5})(\d{3})$/, "$1-$2");
    };
  }
}

function initFormListener() {
  const form = document.getElementById("cadastro-form");
  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();

      if (validateForm(form)) {
        console.log("Formulário Válido. Dados para envio:", new FormData(form));

        successModal.classList.add("active");

        form.reset();
      } else {
        console.log("Formulário Inválido. Corrija os erros.");
      }
    });

    // Aplica as máscaras após o formulário ser carregado
    applyInputMasks();
  }
}

/**
 * SPA - Função principal de Roteamento e Renderização
 * @param {string} path - O caminho da URL (ex: "home", "projetos", "cadastro").
 */
function renderView(path) {
  const viewPath = path === "" ? "home" : path; // Garante que a raiz seja 'home'
  const template = templates[viewPath];

  if (template) {
    // 1. Atualiza o Título da Página (SEO/Usabilidade)
    pageTitle.textContent = template.title;

    // 2. Injeta o Template (Manipulação do DOM)
    appContent.innerHTML = template.content;

    // 3. Atualiza a classe 'active' do menu
    navLinks.forEach((link) => link.classList.remove("active"));
    const activeLink = document.querySelector(
      `.nav-link[data-path="${viewPath}"]`
    );
    if (activeLink) {
      activeLink.classList.add("active");
    }

    // 4. Executa scripts específicos da view (e.g., validação de formulário)
    if (viewPath === "cadastro") {
      initFormListener();
    }
  } else {
    // 5. Rota 404/Padrão
    pageTitle.textContent = "Erro 404 - ONG Esperança";
    appContent.innerHTML =
      '<h2>404</h2><p>Página não encontrada. <a href="#/" class="nav-link" data-path="home">Voltar ao Início</a></p>';
  }
}

/**
 * SPA - Função para lidar com a navegação usando o Hash (Hash Router)
 */
function handleLocation() {
  // Pega o caminho após o hash (#/caminho)
  const path = window.location.hash.substring(2);
  renderView(path);
}

// =================================================================
// 4. PONTO DE ENTRADA (Inicialização)
// =================================================================

// 4.1 Evento para Menu Hamburguer (mantido do seu código original)
mobileToggle.addEventListener("click", () => {
  navDropdown.classList.toggle("active");
});

// 4.2 SPA: Ouve mudanças no Hash (navegação)
window.addEventListener("hashchange", handleLocation);

// 4.3 SPA: Carrega a view inicial (ou a view que está na URL)
handleLocation();

// 4.4 SPA: Configura a navegação para links injetados (Delegation)
// Esta função garante que, mesmo links criados dinamicamente (no template),
// naveguem corretamente sem recarregar a página.
document.body.addEventListener("click", function (e) {
  if (e.target.matches(".nav-link")) {
    e.preventDefault();
    const path = e.target.getAttribute("href").substring(2);
    window.location.hash = "/" + path;
  }
});
