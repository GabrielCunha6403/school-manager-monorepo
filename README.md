# School Manager

## Descrição

O **School Manager** é uma aplicação full-stack para gerenciamento escolar.  
Permite **cadastrar, visualizar, alterar e deletar** usuários, disciplinas, cursos e matrizes curriculares.  

### Funcionalidades principais

- Cursos possuem disciplinas, coordenadores e matriz curricular.  
- Uma matriz curricular é composta por disciplinas em seus respectivos semestres.  
- As disciplinas possuem professores associados.  
- Usuários possuem diferentes permissões conforme seu perfil.

---

## Perfis de usuário e permissões

Existem alguns **usuários modelos** cadastrados no Keycloak, cada um com permissões específicas:

| Perfil | Username | Senha | Permissões |
|--------|----------|-------|------------|
| **ADMINISTRADOR** | administrador | administrador | Cadastrar, visualizar, alterar e deletar usuários |
| **COORDENADOR** | coordenador | coordenador | Cadastrar, visualizar, alterar e deletar disciplinas, cursos e montar a matriz curricular |
| **PROFESSOR** | professor | professor | Visualizar a listagem de cursos e matrizes curriculares associadas |
| **ALUNO** | aluno | aluno | Visualizar a listagem de cursos e matrizes curriculares associadas |

> Cada perfil está cadastrado no Keycloak com suas respectivas **roles** para cada client (`frontend-client` e `backend-client`).
> Acesso do Keycloak no http://localhost:8080/admin (Login: admin | Senha: admin)

---

## Tecnologias utilizadas

### Backend

- Quarkus com Java 21
- Panache (ORM simplificado)
- PostgreSQL rodando em container Docker
- Keycloak 21.1 para gerenciamento de autenticação e permissões

### Frontend

- Angular 18 Standalone rodando em Node 20.17.0
- PrimeNG para componentes visuais
- Bibliotecas Keycloak e JWT para autenticação

---

## Estrutura do projeto

- `backend/`  
  Código-fonte do **backend em Quarkus (Java 21)**, incluindo entidades, controllers e serviços. Conecta-se ao banco PostgreSQL rodando em container Docker.

- `frontend/`  
  Código-fonte do **frontend em Angular 18**, utilizando Node 20.17.0 e PrimeNG. Responsável pela interface do usuário e consumo da API do backend.

- `keycloak-export/`  
  Arquivos de exportação do Keycloak para configuração de usuários e permissões.
  - `school-manager-realm.json` → Realm de importação contendo usuários modelo (ADMINISTRADOR, COORDENADOR, PROFESSOR, ALUNO) e suas respectivas roles para os clients `frontend-client` e `backend-client`.

- `README.md`  
  Documentação completa do projeto, incluindo instruções de instalação, execução e configuração.

---

## Pré-requisitos

- Docker
- Node.js 20.17.0
- Angular 18 Standalone
- Java 21

---

## Instalação e execução

### 1️⃣ Backend

1. Rodar o Docker Compose para criar o banco de dados:

docker-compose up -d

2. Executar o backend para criação das entidades e tabelas:

./mvnw quarkus:dev


### 2️⃣ Frontend

1. Instalar as dependências

cd frontend
npm install

2. Rodar a aplicação:

ng s

A aplicação frontend estará disponível em http://localhost:4200

O backend estará disponível na porta configurada pelo Quarkus (http://localhost:8081)

## Configuração do Keycloak

O projeto utiliza **Keycloak 21.1** para gerenciamento de autenticação e permissões.  

### Realm e usuários

O arquivo de importação do realm está localizado em:

/keycloak-export/school-manager-realm.json


Ele contém:

- **Usuários modelo**:
  - **ADMINISTRADOR**  
    - Username: `administrador`  
    - Senha: `administrador`  
    - Permissões: cadastrar, visualizar, alterar e deletar usuários (Obs: os usuários cadastrados não estão integrados no keycloak,não houve tempo hábil)
  - **COORDENADOR**  
    - Username: `coordenador`  
    - Senha: `coordenador`  
    - Permissões: cadastrar, visualizar, alterar e deletar disciplinas, cursos e montar a matriz curricular
  - **PROFESSOR**  
    - Username: `professor`  
    - Senha: `professor`  
    - Permissões: visualizar listagem de cursos e matrizes curriculares associadas
  - **ALUNO**  
    - Username: `aluno`  
    - Senha: `aluno`  
    - Permissões: visualizar listagem de cursos e matrizes curriculares associadas

- **Roles associadas** para cada client:
  - `frontend-client`
  - `backend-client`

> Importante: para recriar o ambiente Keycloak em outro servidor ou máquina, basta importar este arquivo pelo painel de administração do Keycloak ou usando o comando de importação.

---

## Links dos repositórios

- **Frontend:** [https://github.com/GabrielCunha6403/school-manager-frontend](https://github.com/GabrielCunha6403/school-manager-frontend)  
- **Backend:** [https://github.com/GabrielCunha6403/school-manager](https://github.com/GabrielCunha6403/school-manager)  

---

## Contribuição

Se você deseja contribuir com o projeto:

1. Abra uma **issue** para discutir bugs ou novas funcionalidades.  
2. Faça um **fork** do repositório.  
3. Crie uma **branch** para sua feature ou correção.  
4. Faça um **commit** claro e descritivo.  
5. Envie um **pull request** para análise.

> Certifique-se de seguir o padrão de commits e manter as branches organizadas para facilitar o versionamento.

---

## Licença

Este projeto está licenciado sob a **MIT License**. Consulte o arquivo `LICENSE` para mais detalhes.


