# Self-Evaluation

## 1. What were the most significant things you learned during this assignment?
I learned that prompt engineering is essentially a new form of programming. Creating the custom commands in the `.claude` folder taught me that AI output is only as good as the constraints you put on it. I also deepened my understanding of Node.js `fs/promises` and how to isolate Jest tests by resetting the mock JSON database before each test.

## 2. What was the most challenging part of the project?
The most challenging part was dealing with "AI hallucinations." It was frustrating when the code looked perfectly correct but contained subtle bugs (like using `req.body.id` instead of `req.params.id`). It required me to carefully read line-by-line rather than blindly trusting the output. Setting up the file-system state management for the tests so they didn't overwrite each other was also difficult.

## 3. How will you improve your development process in the future?
Moving forward, I will always implement a "Trust, but Verify" policy with AI. I plan to write my unit tests *before* letting the AI generate the complex logic (Test-Driven Development), so I have an immediate automated check against AI hallucinations. I will also continue to build out a library of custom AI system prompts for different frameworks to ensure consistent code quality.
