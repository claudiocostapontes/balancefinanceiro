API Contábil - Backend

Este projeto é uma API desenvolvida com o framework Spring Boot, estruturada para fornecer serviços web e persistência de dados de forma eficiente e segura.

🛠️ Tecnologias e Dependências

O projeto utiliza as seguintes bibliotecas e frameworks principais:

Spring Web: Utilizado para a criação de endpoints REST e gerenciamento de requisições HTTP.

Spring Data JPA: Abstração para a camada de persistência, facilitando a comunicação com o banco de dados via Hibernate.

PostgreSQL Driver: Driver de conexão para o banco de dados relacional PostgreSQL.

Spring Validation: Implementação do Bean Validation para garantir a integridade dos dados recebidos nas requisições.

🗄️ Banco de Dados

A aplicação está configurada para operar com PostgreSQL. Certifique-se de ter uma instância ativa e configurar as credenciais 
no arquivo src/main/resources/application.properties.

Exemplo de configuração necessária:

Properties
spring.datasource.url=jdbc:postgresql://localhost:5432/nome_do_seu_banco
spring.datasource.username=seu_usuario
spring.datasource.password=sua_senha
spring.jpa.hibernate.ddl-auto=update
🚀 Como Executar
Pré-requisitos
Java 17 ou superior (conforme stack utilizada).

Maven instalado.

PostgreSQL configurado.

Passos para execução
Clone o repositório.

Instale as dependências:

Bash
mvn clean install
Execute a aplicação:

Bash
mvn spring-boot:run
📝 Funcionalidades Implementadas
API de serviços web (REST).

Mapeamento Objeto-Relacional (ORM) com suporte a transações.

Validação automática de campos (ex: CPF, e-mail, campos obrigatórios).

Conectividade nativa com PostgreSQL em ambiente de runtime.
