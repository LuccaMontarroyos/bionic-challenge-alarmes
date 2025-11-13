# Bionic CodeChallenge - Painel de Alarmes

Aplicação web desenvolvida como solução para o Bionic CodeChallenge. O projeto consiste em um painel que exibe, em tempo real, eventos de alarme gerados por um simulador de dispositivos.

A aplicação é dividida em um **Backend** (Node.js/Express) que recebe e armazena os alarmes, um **Frontend** (Vue.js) que exibe os dados, e um **Gerador de Alarmes** (script Node.js) que simula o envio dos eventos.

## ✨ Funcionalidades

* **API REST** para recebimento de eventos de alarme.
* **Armazenamento de dados** em um banco de dados MongoDB.
* **Interface reativa** (Vue.js) para listagem dos alarmes recebidos.
* **Filtragem** por Tipo de Alarme e Tipo de Dispositivo.
* **Atualização automática** da interface com destaque visual para novos alarmes.
* **Paginação** dos resultados.
* **Design responsivo** (mobile-first).
* **Estrutura de projeto organizada** (componentes, store Pinia, serviços).

## 💻 Tecnologias Utilizadas

* **Backend:** Node.js, Express, Mongoose
* **Frontend:** Vue 3 (Composition API), Pinia, TailwindCSS
* **Banco de Dados:** MongoDB
* **Simulador:** Node.js (Script `AlarmGenerator` fornecido)

---

## 🚀 Pré-requisitos

Antes de começar, você precisará ter instalado em sua máquina:
* [Node.js](https://nodejs.org/en/) (v18+ recomendado)
* [npm](https://www.npmjs.com/) (ou yarn)
* [Git](https://git-scm.com/)
* Uma instância do **MongoDB** rodando (localmente ou um cluster no [MongoDB Atlas](https://www.mongodb.com/cloud/atlas))

---

## ⚙️ Instalação e Configuração

1.  Clone este repositório:
    ```bash
    git clone [https://github.com/LuccaMontarroyos/bionic-challenge-alarmes.git](https://github.com/LuccaMontarroyos/bionic-challenge-alarmes.git)
    cd bionic-challenge-alarmes
    ```

2.  **Configure o Backend:**
    * Navegue até a pasta do backend e instale as dependências:
        ```bash
        cd backend
        npm install
        ```
    * Crie um arquivo `.env` na raiz da pasta `backend/`.
    * Adicione sua string de conexão do MongoDB ao arquivo `.env`:
        ```
        MONGO_URI=sua_string_de_conexao_mongodb
        ```
    * Volte para a raiz: `cd ..`

3.  **Configure o Frontend:**
    * Navegue até a pasta do frontend e instale as dependências:
        ```bash
        cd frontend
        npm install
        ```
    * Volte para a raiz: `cd ..`

4.  **Configure o Gerador de Alarmes:**
    * Navegue até a pasta do gerador e instale suas dependências:
        ```bash
        cd AlarmGenerator
        npm install
        ```
    * Volte para a raiz: `cd ..`

---

## 🏃‍♂️ Executando a Aplicação

Para que a aplicação funcione completamente, você precisará de **três terminais** abertos, cada um executando uma parte do sistema.

### Terminal 1: Backend (API)

No primeiro terminal, inicie o servidor da API:

```bash
cd backend
npm run dev
```

### Terminal 2: Frontend (Interface)

No segundo terminal, inicie a aplicação Vue.js:

```bash
cd frontend
npm run dev
```
A interface estará acessível em http://localhost:5173 (ou outra porta indicada pelo Vite).

###Terminal 3: Gerador de Alarmes

No terceiro terminal, inicie o script que simula o envio de alarmes:

```bash
cd frontend
npm run dev
```
Este script começará a enviar eventos POST para a sua API (http://localhost:8082/alarm), e você verá os novos alarmes aparecendo automaticamente na interface.


Aqui está o restante do conteúdo, começando exatamente de onde o seu parou (fechando o bloco de código do Terminal 1):

O servidor estará ouvindo na porta http://localhost:8082.

Terminal 2: Frontend (Interface)
No segundo terminal, inicie a aplicação Vue.js:

Bash

cd frontend
npm run dev
A interface estará acessível em http://localhost:5173 (ou outra porta indicada pelo Vite).

Terminal 3: Gerador de Alarmes
No terceiro terminal, inicie o script que simula o envio de alarmes:

Bash

cd AlarmGenerator
node index.js
Este script começará a enviar eventos POST para a sua API (http://localhost:8082/alarm), e você verá os novos alarmes aparecendo automaticamente na interface.

## Mapeamento de Dados

Para referência na interface, os seguintes códigos são utilizados:

Tipos de Alarme
```
1: Temperatura
2: Vibração
3: Pressão
4: Ruído
5: Movimento
```

Tipos de Dispositivo
```
1: Sensor A
2: Sensor B
3: Sensor C
4: Sensor D
5: Sensor E
```