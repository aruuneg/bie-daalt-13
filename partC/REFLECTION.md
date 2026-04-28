# Personal Reflection on AI-Assisted Development

Completing this assignment with the help of AI tools like Claude and Copilot was a highly educational experience. 

## Key Takeaways
1. **Speed vs. Accuracy:** AI excels at generating scaffolding, standard CRUD operations, and boilerplate test cases. It saved hours of typing standard Express.js routing code. However, it sometimes misses nuanced edge cases (like ensuring a JSON file exists before trying to read from it).
2. **The Importance of Prompt Engineering:** Using the custom commands defined in the `.claude/commands` folder proved that well-structured, constrained prompts yield significantly better and more secure code than generic requests.
3. **Debugging:** When tests failed because the mock database wasn't resetting properly, AI was able to suggest the `beforeEach` and `afterAll` hooks, but it required my foundational understanding of Jest to know *what* to ask for.

Ultimately, AI is an incredible co-pilot, but the developer must remain the pilot in command, carefully reviewing every line of code for security, architecture alignment, and edge-case handling.

