# AI Usage Report

## 1. Introduction and Tool Selection (Question 1)
For this project, I utilized a combination of GitHub Copilot and Claude 3.5 Sonnet to assist in the software development lifecycle. Copilot was primarily used within the IDE for inline code completion, predicting the next lines of boilerplate Express.js routing, and quickly scaffolding Jest test structures. Claude was utilized as a conversational pair-programmer to design the architecture, establish the initial `.claude/commands` custom instructions, and troubleshoot complex test isolation issues. The combination of an inline assistant (Copilot) and a high-level reasoning engine (Claude) provided a comprehensive AI-assisted workflow.

## 2. Integration into the Development Workflow (Question 2)
The AI tools were integrated into distinct phases of the project:
*   **Planning Phase:** I used Claude to compare technology stacks (Express vs. NestJS) and generate the foundational `ARCHITECTURE.md` and `ADR-001.md`. 
*   **Implementation Phase:** Copilot handled the repetitive typing. When creating `taskController.js`, once I defined the `createTask` function, Copilot successfully autocompleted the `updateTask` and `deleteTask` functions by inferring the pattern.
*   **Testing Phase:** I used Claude to generate the initial test suite by utilizing the custom `/test` command we defined in the `.claude/` directory, ensuring the AI adhered strictly to Jest and Supertest standards.

## 3. Productivity and Efficiency Impact (Question 3)
The impact on productivity was massive. Tasks that traditionally take hours—such as writing the OpenAPI 3.0 specification by hand, scaffolding 10 unique unit tests, and setting up the standard Express routing boilerplate—were completed in minutes. I estimate a 60-70% reduction in time spent on foundational setup and boilerplate, allowing me to focus more time on architectural decisions and edge-case handling.

## 4. Code Quality and Maintainability Impact (Question 4)
While AI increased speed, its impact on code quality was a double-edged sword. On one hand, the AI enforced consistent naming conventions and standard RESTful HTTP status codes (200, 201, 400, 404). On the other hand, without strict human review, the AI tended to generate brittle code, especially regarding file system operations. Relying heavily on the custom `.claude/commands` significantly improved the baseline quality by forcing the AI to adhere to my specific architectural constraints (e.g., using `fs/promises` correctly).

## 5. Hallucination Examples
Despite the benefits, the AI confidently generated incorrect information (hallucinated) on several occasions:

**Hallucination 1: Non-existent Node.js FS Methods**
When asking Claude to generate the data model, it initially attempted to use `await fs.readJson()` and `await fs.writeJson()`. While these methods exist in external libraries like `fs-extra`, they do not exist in the native Node.js `fs/promises` module. If I had not reviewed the code, this would have resulted in a `TypeError: fs.readJson is not a function`. I had to manually correct this to use `await fs.readFile()` followed by `JSON.parse()`.

**Hallucination 2: Express Request Parameter Confusion**
When generating the `PUT /tasks/:id` endpoint, Copilot suggested the following code for the controller:
`const taskId = req.body.id;`
This is a hallucination of context. In a standard REST API, the ID for an update operation is passed in the URL path parameters (`req.params.id`), not the request body. Trusting this autocomplete would have broken the update functionality entirely.

## 6. Security Vulnerability Example
**Security Issue 1: Path Traversal Vulnerability**
During the initial generation of the file-reading utility, the AI suggested accepting a dynamic filename from the user to read different task lists:
`const filePath = path.join(__dirname, 'data', req.query.listName + '.json');`
This is a classic Directory Traversal (Path Traversal) vulnerability. If a malicious user sent a request with `?listName=../../../etc/passwd`, the server might attempt to read sensitive system files. I caught this during the review phase and strictly hardcoded the `tasks.json` path in the data model to ensure the user cannot manipulate the file system target.

## 7. Conclusion and Future Strategy (Question 6)
AI tools are incredibly powerful multipliers but require strict supervision. The practice of using custom system prompts (like the `.claude/` folder) is essential for constraining the AI to secure, working patterns. Moving forward, my strategy is to use AI for scaffolding and boilerplate, but treat all AI-generated logic involving authentication, file systems, or database queries as untrusted until manually reviewed and tested.
