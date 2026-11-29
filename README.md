## Aplicativo Mobile - Sabores da Terra

Plataforma colaborativa para compartilhamento e visualização de receitas 

---

## 🎯 Objetivos

O projeto tem como principais objetivos:

- 🍲 Facilitar o compartilhamento de receitas.
- 🔎 Permitir a busca e descoberta de receitas.
- 🌱 Valorizar ingredientes regionais e sazonais.
- ♻️ Sugerir substituições para ingredientes.
- 🥗 Adaptar receitas às restrições alimentares dos usuários.
- ⭐ Permitir avaliações e interações da comunidade.
- 🛒 Facilitar a criação de listas de compras.
- 🤖 Utilizar recomendações para personalizar a experiência.
- 📚 Estimular o aprendizado e compartilhamento de conhecimentos culinários.
- 📱 Disponibilizar receitas de forma prática em dispositivos móveis.

---

## ✨ Principais funcionalidades

### 👤 Usuários e autenticação

- Cadastro de usuários com e-mail e senha.
- Confirmação de cadastro por e-mail.
- Login e autenticação segura.
- Perfil personalizado.
- Configuração de restrições alimentares.
- Histórico de interações.
- Sistema de reputação.
- Selos e funcionalidades desbloqueáveis.
- Seguimento de outros usuários.
- Bloqueio de conteúdos de usuários específicos.
- Modo convidado para navegação em receitas públicas.

### 🍳 Receitas

Cada receita pode possuir:

- Título.
- Descrição.
- Ingredientes e quantidades.
- Modo de preparo.
- Tempo estimado.
- Rendimento.
- Categorias.
- Tags.
- Fotos.
- Vídeos curtos de até 30 segundos.
- Áudio narrado.
- Dicas e truques.
- Informações nutricionais.
- Origem geográfica.
- Informações de sazonalidade.

O usuário também pode:

- Criar receitas.
- Visualizar receitas.
- Editar e excluir suas próprias receitas.
- Clonar receitas existentes.
- Adaptar ingredientes e quantidades.
- Marcar receitas como favoritas.
- Criar listas personalizadas de favoritos.
- Marcar receitas como "já testei".
- Registrar experiências e observações.
- Criar um diário de cozinha.
- Anexar fotos privadas aos registros de receitas testadas.
- Criar uma lista de receitas que deseja experimentar.
- Importar receitas de arquivos JSON ou CSV (até 25 por arquivo).

### 🔎 Busca e filtros

A plataforma permite pesquisar receitas utilizando diferentes critérios:

- Nome.
- Ingrediente.
- Tempo de preparo.
- Dificuldade.
- Tipo de dieta.
- Região.
- Categorias.
- Tags.
- Sazonalidade.

Também estão previstos:

- Filtros combinados.
- Sugestões de pesquisa durante a digitação.
- Histórico de pesquisas.
- Busca por voz.
- Busca por imagem.
- Leitura de código de barras para identificação de produtos.

### ⭐ Avaliações e comunidade

Os usuários podem:

- Avaliar receitas de 1 a 5 estrelas.
- Escrever comentários.
- Fazer perguntas sobre receitas.
- Responder dúvidas de outros usuários.
- Sugerir alterações.
- Compartilhar receitas.
- Denunciar conteúdos inadequados.
- Participar de desafios culinários.
- Interagir com outros usuários.

As avaliações da comunidade podem influenciar a relevância e o ranking das receitas.

### 🥗 Restrições alimentares e substituições

O usuário pode configurar preferências e restrições alimentares, permitindo adaptar a experiência de acordo com seu perfil.

Exemplos:

- Veganismo.
- Sem glúten.
- Sem lactose.
- Low FODMAP.
- Outras restrições cadastradas pelo sistema.

O módulo de substituição inteligente poderá sugerir alternativas para:

- Alergias.
- Intolerâncias.
- Ingredientes indisponíveis.
- Preferências alimentares.

### 🛒 Lista de compras

O aplicativo pode gerar automaticamente uma lista de compras a partir das receitas selecionadas.

Os ingredientes são agrupados por categorias, como:

- Hortifruti.
- Laticínios.
- Carnes.
- Cereais.
- Temperos.
- Outros.

O usuário pode:

- Marcar itens como comprados.
- Editar a lista.
- Compartilhar a lista.
- Exportar a lista.
- Utilizar a lista offline.

### 🌎 Regionalidade e sazonalidade

Um dos principais diferenciais do projeto é a valorização da culinária regional.

O sistema poderá utilizar informações como:

- Região aproximada do usuário.
- Estação do ano.
- Origem geográfica da receita.
- Calendário agrícola.
- Disponibilidade sazonal dos ingredientes.

Com essas informações, o aplicativo poderá destacar receitas e ingredientes mais adequados para cada período e região.

### 🤖 Recomendações

O sistema poderá recomendar receitas com base em:

- Preferências do usuário.
- Restrições alimentares.
- Histórico de pesquisas.
- Receitas visualizadas.
- Receitas salvas.
- Receitas já testadas.
- Interações com a comunidade.
- Sazonalidade.
- Região aproximada.
- Ingredientes disponíveis.

### 📌 Regras de negócio implementadas

- Visitantes podem consultar receitas, mas precisam entrar ou criar uma conta para cadastrar conteúdo, salvar itens, comentar, avaliar ou alterar listas e preferências.
- As categorias alimentares (Vegano, Vegetariano, Sem glúten, Sem lactose e Low Carb) são as mesmas no perfil, no cadastro de receitas e na busca. A busca combina nome/ingrediente, dieta, tempo, dificuldade e tags; quando autenticado, aplica também as tags preferidas e exclui receitas com ingredientes ocultos no perfil.
- Ingredientes restritos são excluídos das recomendações e da busca autenticada, além de gerar um aviso na página da receita. Isso não substitui a leitura de rótulos nem garante proteção contra alergênicos ou contaminação cruzada.
- As substituições incluem sugestões de um catálogo curado e uma alternativa opcional informada pelo autor para cada ingrediente da receita. São apenas sugestões: não modificam a receita original e podem alterar sabor ou textura.
- Uma avaliação contém nota de 1 a 5 e comentário opcional. O autor pode editar ou excluir a própria avaliação; comentários da comunidade continuam sendo uma interação separada.
- Receitas salvas para acesso offline guardam localmente ingredientes, quantidades, passos e avaliações. Mídia e ações que alteram dados ainda precisam de conexão; o conteúdo salvo é atualizado ao reconectar.
- Notificações foram removidas porque o recebimento não funcionava de forma confiável no Expo Go. O temporizador do modo de preparo continua disponível enquanto a tela está aberta e avisa localmente; ele não envia um aviso em segundo plano.
- O modo de preparo exibe uma etapa por vez e oferece um temporizador de 1 a 180 minutos.
- O resumo nutricional usa valores por 100 g da TACO, 4ª edição revisada e ampliada (NEPA/Unicamp, 2011). No cadastro, a busca sugere descritores oficiais para selecionar correspondências exatas; a receita continua aceitando itens fora da TACO, que são apontados como pendências em vez de receber valores inventados. O cálculo aceita quantidades em gramas ou quilogramas (inclusive decimais com vírgula); medidas caseiras sem conversão confiável não são estimadas. Fonte: [TACO (PDF oficial)](https://nepa.unicamp.br/wp-content/uploads/sites/27/2023/10/taco_4_edicao_ampliada_e_revisada.pdf); a publicação permite reprodução com citação da fonte.
- A sazonalidade usa os meses de colheita publicados pela [Embrapa Amazônia Oriental para 21 fruteiras da Amazônia](https://www.infoteca.cnptia.embrapa.br/infoteca/handle/doc/1122621), com referência às condições de Belém/PA e variação local possível de 1–2 meses. Para hortaliças da [tabela regional de plantio da Embrapa](https://www.embrapa.br/documents/1355126/2502095/tabela+de+informacoes+para+o+plantio.docx+%281%29.pdf/66c01c27-30bf-8de4-9691-0dd365746d3f), o app deriva uma janela estimada combinando meses de plantio por macrorregião e dias até a colheita; a interface identifica essas janelas como estimativas, não como colheitas diretamente observadas. A cobertura não inclui todos os alimentos: a tela da receita informa exemplos reconhecidos, e nomes plurais como “tomates” também são comparados. Ingredientes sem fonte continuam sem indicação. Oferta de CEASA/CEAGESP não é tratada como safra agrícola.
- O perfil disponibiliza templates de exemplo JSON e CSV para baixar no navegador ou compartilhar/salvar no celular. A importação aceita cabeçalhos `title`, `description`, `prepTimeMinutes`, `servings`, `difficulty`, `ingredients`, `tags` e `steps`; ingredientes, tags e passos são listas JSON. São aceitas até 25 receitas por arquivo; imagens e outras mídias não são importadas.

### 📱 Experiência mobile

O aplicativo foi planejado para dispositivos móveis, oferecendo:

- Interface adaptável para smartphones e tablets.
- Orientação retrato e paisagem.
- Modo noturno.
- Modo de preparo em tela cheia.
- Temporizadores por etapa.
- Funcionamento offline para receitas salvas.
- Sincronização posterior quando a conexão for restabelecida.
- Salvamento do estado da aplicação.
- Notificações personalizadas.

---

## 📋 Backlog

| ID | Épico | História de Usuário | Prioridade | Sprint |
|---|---|---|---|---|
| US1 | Autenticação | Criar uma conta com e-mail e senha. | 🔴 Alta | 1 |
| US2 | Autenticação | Fazer login para acessar a conta. | 🔴 Alta | 1 |
| US3 | Perfil | Configurar restrições alimentares. | 🔴 Alta | 2 |
| US4 | Receitas | Cadastrar uma receita com ingredientes e modo de preparo. | 🔴 Alta | 1 |
| US5 | Receitas | Visualizar uma receita. | 🔴 Alta | 1 |
| US6 | Receitas | Editar e excluir minhas receitas. | 🔴 Alta | 1 |
| US7 | Busca | Pesquisar receitas por nome ou ingrediente. | 🔴 Alta | 2 |
| US8 | Busca | Filtrar receitas por dieta, tempo e dificuldade. | 🔴 Alta | 2 |
| US9 | Favoritos | Salvar receitas como favoritas. | 🔴 Alta | 1 |
| US10 | Avaliação | Avaliar receitas com estrelas e comentários. | 🟡 Média | 1 |
| US11 | Lista de compras | Gerar uma lista de compras a partir de uma receita. | 🟡 Média | 2 |
| US12 | Substituição | Receber sugestões de substituição de ingredientes. | 🟡 Média | 3 |
| US13 | Recomendações | Receber recomendações baseadas nas preferências. | 🟡 Média | 3 |
| US14 | Offline | Acessar receitas salvas sem internet. | 🟡 Média | 3 |
| US15 | Notificações | Receber sugestões de receitas. | 🟢 Baixa | 3 |

---

## 🏃 Sprints

### Sprint 1 — Funcionalidades principais

- Autenticação e cadastro.
- Login.
- Cadastro de receitas.
- Visualização de receitas.
- Edição e exclusão de receitas.
- Sistema de favoritos.
- Avaliação de receitas.

### Sprint 2 — Personalização e descoberta

- Perfil do usuário.
- Restrições alimentares.
- Pesquisa de receitas.
- Filtros.
- Lista de compras.

### Sprint 3 — Recursos avançados

- Substituição de ingredientes.
- Recomendações personalizadas.
- Acesso offline.
- Notificações.

---

## 🛠️ Tecnologias

As tecnologias utilizadas no projeto devem ser listadas conforme a implementação atual:

| Tecnologia | Utilização |
|---|---|
| React Native | Desenvolvimento do aplicativo mobile |
| TypeScript | Tipagem e desenvolvimento da aplicação |
| Expo | Ambiente e ferramentas para desenvolvimento mobile |
| MySQL | Persistência dos dados |
| Git | Controle de versão |
| GitHub | Hospedagem e colaboração do código |

---

## ⚙️ Requisitos

Antes de executar o projeto, é necessário ter instalado:

- **Node.js**
- **npm**
- **Git**
- **Expo CLI / Expo**
- **Android Studio**, caso seja utilizado um emulador Android
- Dispositivo Android físico, caso a aplicação seja executada diretamente no celular

---

## 🚀 Instalação

Clone o repositório:

```bash
git clone https://github.com/PaulaEmy/SaboresDaTerra.git
```

Entre na pasta do projeto:

```bash
cd SaboresDaTerra
```

Instale as dependências:

```bash
npm install
```

---

## ▶️ Executando o projeto

Para iniciar a aplicação:

```bash
npx expo start
```

Após iniciar o servidor, é possível executar o aplicativo utilizando:

- 📱 Dispositivo físico com Expo Go;
- 🤖 Emulador Android;
- 📲 Outras opções compatíveis com o ambiente Expo configurado.

---

## 🔐 Configuração de ambiente

Caso o projeto utilize variáveis de ambiente, crie um arquivo `.env` na raiz do projeto.

Exemplo:

```env
API_URL=
DATABASE_URL=
AUTH_URL=
```

> **Importante:** não envie senhas, tokens, chaves privadas ou outras credenciais para o GitHub. O arquivo `.env` deve estar incluído no `.gitignore`.

---

## 🗺️ Roadmap

### Sprint 1

- [x] Cadastro
- [x] Login
- [x] Cadastro de receitas
- [x] Visualização de receitas
- [x] Edição e exclusão de receitas
- [x] Favoritos
- [x] Avaliações

### Sprint 2

- [ ] Perfil e restrições alimentares
- [ ] Busca por receitas
- [ ] Filtros
- [ ] Lista de compras

### Sprint 3

- [ ] Substituição de ingredientes
- [ ] Recomendações
- [ ] Modo offline
- [ ] Notificações

---

# Welcome to your Expo app 👋

This is an [Expo](https://expo.dev) project created with [`create-expo-app`](https://www.npmjs.com/package/create-expo-app).

## Get started

1. Install dependencies

   ```bash
   npm install
   ```

2. Start the app

   ```bash
   npx expo start
   ```

## Backend de autenticação

A API usa Node.js 20+, Express e MySQL 8. O cadastro fica pendente até a pessoa confirmar o e-mail; somente então os dados são movidos para `users`. As senhas são armazenadas com bcrypt e o login retorna um JWT de 24 horas.

1. Crie o banco executando `backend/schema.sql` no MySQL Workbench ou cliente MySQL.
2. Copie `backend/.env.example` para `backend/.env` e informe os dados do MySQL, um `JWT_SECRET` aleatório com pelo menos 32 caracteres e as credenciais SMTP válidas. `API_PUBLIC_URL` deve ser a URL acessível pelo destinatário do e-mail.
3. Instale e inicie a API:

   ```bash
   npm --prefix backend install
   npm run api:dev
   ```

4. Crie `.env` na raiz a partir de `.env.example`. Para web e emulador Android, `http://localhost:3000` costuma funcionar. Em um celular físico, use o IP local do computador na porta `3000`; o celular e o computador precisam estar na mesma rede.
5. Inicie o app em outro terminal com `npm start`. A confirmação de email precisa apontar para o endereço público da API configurado em `API_PUBLIC_URL`.

Endpoints disponíveis: `POST /api/auth/register`, `POST /api/auth/resend-verification`, `POST /api/auth/verify`, `POST /api/auth/login`, `GET /api/auth/me` e `GET /health`. A conta só é criada quando a pessoa confirma o link enviado por email. Para produção, configure HTTPS, SMTP real, `APP_ORIGINS` com as origens do app e segredos próprios; não use os valores de exemplo.

O catálogo e os detalhes vêm das tabelas MySQL `recipes`, `recipe_ingredients`, `recipe_tags`, `recipe_steps` e `recipe_media`. Comentários, avaliações, denúncias, favoritos, listas, ingredientes escondidos e compras também são persistidos por usuário. Autores podem marcar receitas com tags sugeridas ou personalizadas; a busca aceita texto, ingredientes, tags e filtros combináveis de dieta, tempo e dificuldade. Ingredientes escondidos não removem receitas dos resultados gerais: são considerados nas recomendações personalizadas e geram um aviso na página da receita. Na página de uma receita, todos os ingredientes podem ser adicionados de uma vez à lista de compras, mantendo os itens e quantidades já existentes. A API oferece `GET /api/recipes`, `GET /api/recipes/:id`, `GET /api/recipes/mine` e operações autenticadas para criar e interagir com receitas. Mídias ficam em `backend/uploads/` no desenvolvimento; esse diretório precisa persistir e ser preservado ao reiniciar ou atualizar a API. Em produção, use armazenamento persistente (como um volume) ou armazenamento de objetos, pois o disco efêmero pode remover arquivos sem remover seus registros do banco. Referências sem arquivo são removidas do catálogo ao serem acessadas, e a API responde 404 em vez de erro interno.

In the output, you'll find options to open the app in a

- [development build](https://docs.expo.dev/develop/development-builds/introduction/)
- [Android emulator](https://docs.expo.dev/workflow/android-studio-emulator/)
- [iOS simulator](https://docs.expo.dev/workflow/ios-simulator/)
- [Expo Go](https://expo.dev/go), a limited sandbox for trying out app development with Expo

You can start developing by editing the files inside the **app** directory. This project uses [file-based routing](https://docs.expo.dev/router/introduction).

## Get a fresh project

When you're ready, run:

```bash
npm run reset-project
```

This command will move the starter code to the **app-example** directory and create a blank **app** directory where you can start developing.

### Other setup steps

- To set up ESLint for linting, run `npx expo lint`, or follow our guide on ["Using ESLint and Prettier"](https://docs.expo.dev/guides/using-eslint/)
- If you'd like to set up unit testing, follow our guide on ["Unit Testing with Jest"](https://docs.expo.dev/develop/unit-testing/)
- Learn more about the TypeScript setup in this template in our guide on ["Using TypeScript"](https://docs.expo.dev/guides/typescript/)

## Learn more

To learn more about developing your project with Expo, look at the following resources:

- [Expo documentation](https://docs.expo.dev/): Learn fundamentals, or go into advanced topics with our [guides](https://docs.expo.dev/guides).
- [Learn Expo tutorial](https://docs.expo.dev/tutorial/introduction/): Follow a step-by-step tutorial where you'll create a project that runs on Android, iOS, and the web.

## Join the community

Join our community of developers creating universal apps.

- [Expo on GitHub](https://github.com/expo/expo): View our open source platform and contribute.
- [Discord community](https://chat.expo.dev): Chat with Expo users and ask questions.
