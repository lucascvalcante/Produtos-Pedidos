# Sistema de Produtos e Pedidos
Lucas Cabeça Cavalcante

O sistema permite gerenciar produtos e registrar pedidos por meio de três aplicações:

- **API REST:** desenvolvida com Spring Boot e Spring Data JPA.
- **Aplicação Web:** desenvolvida com Spring Boot e Thymeleaf, utilizada pelo dono da loja.
- **Aplicativo Mobile:** desenvolvido com React Native e Expo, utilizado pelos clientes.

## 1. Estrutura do Projeto

```text
Prova2_Lab/
├── api/           # API REST
├── web/           # Aplicação Web
├── mobile/        # Aplicativo Mobile
└── README.md
```

## 2. Pré-requisitos

Para executar o projeto, é necessário ter instalado:

- JDK 17 ou superior
- Node.js e npm
- Expo Go no celular, caso utilize um dispositivo físico

As aplicações Java possuem Maven Wrapper (`mvnw`), portanto não é necessário instalar o Maven separadamente.

Para executar o aplicativo em um celular físico, o celular precisa conseguir acessar o computador pela rede.

## 3. Como Executar o Projeto

As três aplicações devem ser executadas separadamente.

Recomenda-se iniciar primeiro a API REST, depois a aplicação web e, por último, o aplicativo mobile.

### 3.1. Executar a API REST

Abra um terminal na pasta `api`:

```bash
cd api
./mvnw spring-boot:run
```

No Windows:

```bash
cd api
mvnw.cmd spring-boot:run
```

A API será iniciada na porta **8080**.

Para verificar se está funcionando, acesse:

http://localhost:8080/produtos

Se estiver funcionando corretamente, será retornado um JSON com os produtos cadastrados ou uma lista vazia.

#### Banco de Dados

A API utiliza o banco de dados H2, configurado no arquivo:

`api/src/main/resources/application.properties`

Configurações principais:

```properties
server.port=8080
spring.datasource.url=jdbc:h2:file:./data/loja
spring.jpa.hibernate.ddl-auto=update
```

O banco de dados é armazenado em arquivo, não sendo necessário instalar um servidor de banco de dados separado.

Quando executada a partir da pasta `api`, a aplicação utiliza o diretório `api/data/` para armazenar os dados.

**Importante:** a API deve permanecer em execução para que as outras duas aplicações funcionem.

### 3.2. Executar a Aplicação Web

Abra outro terminal na pasta `web`:

```bash
cd web
./mvnw spring-boot:run
```

No Windows:

```bash
cd web
mvnw.cmd spring-boot:run
```

A aplicação web será iniciada na porta **8081**.

Acesse pelo navegador:

**Produtos:**

http://localhost:8081/produtos

**Pedidos:**

http://localhost:8081/pedidos

A aplicação web utiliza a seguinte configuração no arquivo `web/src/main/resources/application.properties`:

```properties
server.port=8081
api.url=http://localhost:8080
```

Portanto, a API deve estar em execução na porta 8080 antes de iniciar a utilização do sistema web.

### 3.3. Executar o Aplicativo Mobile

Antes de executar o aplicativo mobile, é necessário configurar o endereço da API.

Abra o arquivo:

`mobile/api.js`

Para utilizar o aplicativo tanto no Expo Web quanto no Expo Go, a configuração recomendada é:

```javascript
import { Platform } from 'react-native';

const API_URL_WEB = 'http://localhost:8080';
const API_URL_MOBILE = 'http://SEU_IP:8080';

export const API_URL =
  Platform.OS === 'web'
    ? API_URL_WEB
    : API_URL_MOBILE;
```

Substitua `SEU_IP` pelo endereço IPv4 do computador que está executando a API.

#### Descobrir o IP do Computador

No Linux, execute:

```bash
hostname -I
```

No Windows, execute:

```bash
ipconfig
```

Utilize o endereço IPv4 correspondente à rede em que o computador está conectado.

Por exemplo, se o endereço for `192.168.1.100`, a configuração ficará:

```javascript
const API_URL_MOBILE = 'http://192.168.1.100:8080';
```

Esse endereço é apenas um exemplo e deve ser substituído pelo IP correto.

**Importante:**

- Para o Expo Web aberto no mesmo computador da API, utiliza-se `localhost:8080`.
- Para o Expo Go no celular, utiliza-se o endereço IPv4 do computador.
- O celular deve conseguir acessar o computador pela rede.
- Caso mude de rede Wi-Fi, pode ser necessário atualizar o IP no arquivo `api.js`.

#### Iniciar o Expo

Abra um terceiro terminal na pasta `mobile`:

```bash
cd mobile
npm install
```

Depois, execute:

```bash
npx expo start --clear
```

O comando iniciará o Expo e exibirá um QR Code no terminal.

Para executar no celular:

1. Instale o aplicativo Expo Go.
2. Verifique se o celular consegue acessar o computador pela rede.
3. Abra o Expo Go.
4. Escaneie o QR Code apresentado no terminal.
5. Aguarde o carregamento da aplicação.

O parâmetro `--clear` limpa o cache de desenvolvimento do Expo, evitando problemas com versões anteriores do código.

#### Executar no Expo Web

Para executar o aplicativo no navegador, utilize:

```bash
npm run web
```

O Expo iniciará a versão web do aplicativo.


## 4. Endpoints da API REST

A API REST está disponível em:

`http://localhost:8080`

### 4.1. Produtos

| Método | Endpoint | Descrição | Sucesso | Erros |
|---|---|---|---|---|
| GET | `/produtos` | Lista todos os produtos | 200 OK | — |
| GET | `/produtos/{id}` | Busca produto pelo ID | 200 OK | 404 Not Found |
| POST | `/produtos` | Cadastra um produto | 201 Created | 400 Bad Request |
| PUT | `/produtos/{id}` | Atualiza um produto | 200 OK | 400 Bad Request, 404 Not Found |
| DELETE | `/produtos/{id}` | Remove um produto | 204 No Content | 404 Not Found, 409 Conflict |

Exemplo de JSON para cadastrar um produto:

```json
{
  "nome": "Caderno",
  "descricao": "Caderno de 100 folhas",
  "preco": 15.90,
  "estoque": 20
}
```

### 4.2. Pedidos

| Método | Endpoint | Descrição | Sucesso | Erros |
|---|---|---|---|---|
| GET | `/pedidos` | Lista todos os pedidos | 200 OK | — |
| GET | `/pedidos/{id}` | Busca pedido pelo ID | 200 OK | 404 Not Found |
| POST | `/pedidos` | Cria um pedido | 201 Created | 400 Bad Request, 404 Not Found, 409 Conflict |
| DELETE | `/pedidos/{id}` | Cancela um pedido | 204 No Content | 404 Not Found |

Exemplo de JSON para criar um pedido:

```json
{
  "produtoId": 1,
  "quantidade": 2
}
```

Ao criar o pedido, a API verifica a disponibilidade do produto e desconta a quantidade solicitada do estoque.
Se não houver estoque suficiente, a API retorna `409 Conflict`.
Ao cancelar um pedido, a quantidade comprada é devolvida ao estoque.

### 4.3. Tratamento de Erros

A API utiliza respostas de erro no formato ProblemDetail.

Os principais códigos utilizados são:

| Código | Significado |
|---|---|
| 400 Bad Request | Dados inválidos ou JSON malformado |
| 404 Not Found | Produto ou pedido inexistente |
| 409 Conflict | Estoque insuficiente ou tentativa de remover produto com pedidos associados |

Nos erros de validação, a resposta também identifica os campos inválidos por meio do objeto `erros`.
