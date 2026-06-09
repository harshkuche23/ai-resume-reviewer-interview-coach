# Spring Boot & System Design Interview Q&A

This document provides complete, high-quality, professional explanations for the core architectural and implementation decisions made in this project. Use this to prepare for Java / Spring Boot interview assessments.

---

### Q1: Explain Spring AI and how it fits into the Spring ecosystem.
**Answer:**
Spring AI is a project designed to streamline the integration of Artificial Intelligence and Large Language Models (LLMs) into Spring applications. It follows the core philosophy of the Spring ecosystem: **portable service abstractions**. 

Instead of binding your application code to model-specific SDKs (like OpenAI's Java SDK or Google's Vertex SDK), Spring AI provides unified interfaces like `ChatModel`, `StreamingChatModel`, and `EmbeddingModel`. By injecting these interfaces into your services, your code remains model-agnostic. Swapping models only requires changing your Maven/Gradle dependencies and updating configuration properties (`application.yml`), without modifying a single line of Java business code.

---

### Q2: Why did you implement a separate Service Layer? Why not call the parser and AI clients directly from the Controller?
**Answer:**
This is a core design choice enforcing the **Separation of Concerns (SoC)** and the **Single Responsibility Principle (SRP)**:
1.  **Business Logic Encapsulation**: Controllers should only act as web entry points. Their responsibilities include mapping HTTP requests, handling CORS, validating input parameters, and wrapping responses in HTTP status codes. They should have no knowledge of *how* text is extracted from a PDF or *how* a prompt is compiled for an LLM.
2.  **Testability**: By separating the Controller from the Service Layer, we can write isolated unit tests. We can test the Controller using `MockMvc` and mock the service behavior completely, as well as test services independently using pure JUnit/Mockito without booting up the web servlet container.
3.  **Reusability**: If we decide to expose these same analysis features via another interface in the future (e.g. a Command Line Interface, a SOAP endpoint, or a Scheduled background job), we can reuse the service classes directly without changing any code.

---

### Q3: What is the purpose of Data Transfer Objects (DTOs)? Why not return Database Entities directly to the API?
**Answer:**
Exposing database JPA entities directly to REST API responses is an anti-pattern for several reasons:
1.  **Tight Coupling**: If you modify your database schema (e.g. splitting columns or changing database relationships), your API response structure would immediately break, impacting frontend clients. DTOs act as a buffer/abstraction layer.
2.  **Security (Data Exposure)**: Database entities often contain sensitive internal fields (such as system IDs, created/updated timestamps, or audit logs) that do not belong in public REST responses. DTOs ensure we only transfer the exact data required by the presentation layer.
3.  **Serialization Overhead**: JPA entities can contain complex relationships (like `@ManyToOne` or `@OneToMany` lazy-loaded proxies) which can trigger recursive loops and trigger `LazyInitializationException` or stack overflow errors during JSON serialization by Jackson.

---

### Q4: How does file upload work in Spring Boot?
**Answer:**
File uploads in Spring Boot are handled via the `MultipartFile` abstraction.
1.  When a client sends a `multipart/form-data` request, Spring's `DispatcherServlet` delegates the incoming request to a `MultipartResolver` bean (configured by default).
2.  The resolver parses the HTTP request stream, extracts the file contents and metadata, and binds them into a `MultipartFile` controller parameter.
3.  Spring allows us to configure upload thresholds in `application.yml` using `spring.servlet.multipart.max-file-size` to prevent Denial of Service (DoS) attacks from excessively large file uploads. In this project, we capped files at 10MB and set up a custom `GlobalExceptionHandler` to handle `MaxUploadSizeExceededException` gracefully.

---

### Q5: How does `PromptTemplate` work in Spring AI?
**Answer:**
`PromptTemplate` is Spring AI's equivalent to standard string templating engines.
1.  Instead of using hardcoded string concatenation, we write system instructions containing placeholder tokens (e.g., `{resumeText}`) in a text file.
2.  The prompt template parses this text. At runtime, we pass a key-value `Map` of arguments. The template interpolates these variables, safely building the final `Prompt` object.
3.  This isolation decouples system engineering instructions from core Java source files, making prompts easily configurable and protecting the application against prompt injection.

---

### Q6: How does a Spring Boot application start up under the hood?
**Answer:**
When you run `SpringApplication.run(CoachApplication.class, args)`:
1.  **Bootstrapping**: An instance of `SpringApplication` is initialized, detecting the type of web application (reactive vs servlet-based).
2.  **Context Creation**: The Application Context (the core Spring container) is instantiated.
3.  **Classpath Scanning**: Spring scans for configuration annotations (like `@ComponentScan`, `@EnableAutoConfiguration`, `@Configuration`). It scans starting from the package of your main class downwards.
4.  **Auto-Configuration**: Spring Boot's auto-configures defaults (like starting an embedded Tomcat server on port 8080, configuring H2 data sources, and initializing Hibernate JPA entity managers).
5.  **Bean Registration**: Class annotations like `@Service`, `@Repository`, and `@RestController` are detected. Instances (beans) are created, their dependencies are autowired, and they are registered into the Spring IoC container.
6.  **WebServer Boot**: The embedded Tomcat servlet container starts, ready to receive incoming HTTP requests.

---

### Q7: Why did you choose Constructor Injection over Field Injection (`@Autowired`)?
**Answer:**
Constructor Injection is the industry best practice, and we implement it strictly:
1.  **Immutability**: Dependencies can be declared as `final`, ensuring they cannot be mutated once the bean is created.
2.  **No NullPointerExceptions**: Using field injection permits creating an object instance without its dependencies, which can lead to runtime crashes. Constructor injection makes it impossible to instantiate the class without passing the required dependencies.
3.  **Ease of Unit Testing**: In unit tests, we don't need a Spring container to inject dependencies. We can just instantiate the class using the `new` operator and pass mock objects (created via Mockito) directly into the constructor.
4.  **Clear Dependency Declaration**: It makes class dependencies explicit, warning developers when a class has accumulated too many responsibilities (indicated by a large number of constructor arguments).

---

### Q8: What are the main challenges of building an AI-powered system, and how did you resolve them?
**Answer:**
1.  **Unpredictable LLM Formats**: LLMs can return raw markdown code blocks or introduction/conclusion commentary alongside JSON. We resolved this by writing a robust cleaning helper in `JsonUtils.java` that strips code backticks and isolates the raw JSON string before deserializing.
2.  **Slow AI Latency**: AI requests can take 3-5 seconds. We addressed this on the frontend by implementing a multi-step progress simulator and loading spinner, boosting user engagement and setting clear expectations.
3.  **API Key Management**: Hardcoding credentials compromises security. We made API keys configurable through environment variables (`$env:OPENAI_API_KEY`), ensuring they are kept out of source code.
