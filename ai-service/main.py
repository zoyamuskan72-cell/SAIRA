from fastapi import FastAPI, UploadFile, File, HTTPException
from pydantic import BaseModel, Field
from typing import Literal
from pypdf import PdfReader
from io import BytesIO
from difflib import SequenceMatcher
import re


# ==========================================
# SAIRA AI SERVICE
# ==========================================

app = FastAPI(
    title="SAIRA AI Service",
    description="Python AI service for SAIRA Interview Robot",
    version="1.0.0"
)


# ==========================================
# REQUEST MODELS
# ==========================================

class ResumeRequest(BaseModel):
    resume_text: str = Field(
        min_length=20,
        max_length=20000
    )


class QuestionRequest(BaseModel):

    skills: list[str] = Field(min_length=1)

    difficulty: Literal[
        "Beginner",
        "Intermediate",
        "Moderate"
    ]

    total_questions: int = Field(
        default=5,
        ge=1,
        le=15
    )


class AnswerEvaluationRequest(BaseModel):

    question: str = Field(
        min_length=5,
        max_length=1000
    )

    answer: str = Field(
        min_length=1,
        max_length=5000
    )

    expected_answer: str = Field(
        min_length=1,
        max_length=5000
    )

    expected_keywords: list[str] = Field(
        min_length=1
    )


# ==========================================
# TECHNICAL SKILLS DATABASE
# ==========================================

SKILLS_DATABASE = [
    "Python",
    "Java",
    "JavaScript",
    "C",
    "C++",
    "React",
    "Node.js",
    "Express",
    "MongoDB",
    "SQL",
    "HTML",
    "CSS",
    "Machine Learning",
    "Deep Learning",
    "Data Analysis",
    "Git",
    "REST API",
    "Artificial Intelligence",
    "Pandas",
    "NumPy"
]


# ==========================================
# INTERVIEW QUESTION DATABASE
# ==========================================

QUESTION_BANK = {

    "python": {
        "Beginner": [
            "What is Python and what are its main features?",
            "What is the difference between a list and a tuple?",
            "What are Python variables?"
        ],
        "Intermediate": [
            "Explain decorators in Python.",
            "What is the difference between shallow copy and deep copy?",
            "How does exception handling work in Python?"
        ],
        "Moderate": [
            "Explain Python memory management and garbage collection.",
            "How do Python generators improve memory efficiency?",
            "Explain multithreading and multiprocessing in Python."
        ]
    },

    "java": {
        "Beginner": [
            "What is Java?",
            "What is the difference between JDK, JRE and JVM?",
            "What is a class and an object in Java?"
        ],
        "Intermediate": [
            "Explain method overloading and method overriding.",
            "What is the difference between an abstract class and an interface?",
            "Explain exception handling in Java."
        ],
        "Moderate": [
            "Explain Java multithreading and synchronization.",
            "How does garbage collection work in Java?",
            "Explain the Java Collections Framework."
        ]
    },

    "javascript": {
        "Beginner": [
            "What is JavaScript?",
            "What are variables in JavaScript?",
            "What is the difference between let and const?"
        ],
        "Intermediate": [
            "Explain closures in JavaScript.",
            "What is the difference between == and ===?",
            "Explain promises and async/await."
        ],
        "Moderate": [
            "Explain the JavaScript event loop.",
            "How does prototypal inheritance work?",
            "Explain event delegation in JavaScript."
        ]
    },

    "react": {
        "Beginner": [
            "What is React?",
            "What are components in React?",
            "What is JSX?"
        ],
        "Intermediate": [
            "What is the useState hook?",
            "Explain the useEffect hook.",
            "What is the difference between props and state?"
        ],
        "Moderate": [
            "Explain React's virtual DOM.",
            "How can you optimize React application performance?",
            "Explain React component lifecycle concepts."
        ]
    },

    "mongodb": {
        "Beginner": [
            "What is MongoDB?",
            "What is a document in MongoDB?",
            "What is the difference between SQL and MongoDB?"
        ],
        "Intermediate": [
            "What is the aggregation pipeline in MongoDB?",
            "Explain indexing in MongoDB.",
            "What is the difference between find() and findOne()?"
        ],
        "Moderate": [
            "Explain MongoDB replication.",
            "How does MongoDB sharding work?",
            "How would you optimize a slow MongoDB query?"
        ]
    },

    "machine learning": {
        "Beginner": [
            "What is Machine Learning?",
            "What is supervised learning?",
            "What is the difference between AI and Machine Learning?"
        ],
        "Intermediate": [
            "Explain overfitting and underfitting.",
            "What is the difference between classification and regression?",
            "What is feature engineering?"
        ],
        "Moderate": [
            "Explain the bias-variance tradeoff.",
            "How does cross-validation help model evaluation?",
            "How would you handle an imbalanced dataset?"
        ]
    }
}
# ==========================================
# HR AND PERSONAL INTERVIEW QUESTION BANK
# ==========================================

HR_QUESTION_BANK = {

    "Introduction": [
        "Tell me about yourself.",
        "Can you briefly introduce yourself and your background?"
    ],

    "HR": [
        "Why should we hire you?",
        "Why do you want to join our company?",
        "What are your strengths and weaknesses?",
        "Where do you see yourself in five years?"
    ],

    "Behavioural": [
        "Describe a challenge you faced and how you handled it.",
        "How do you handle pressure and stressful situations?",
        "Tell me about a time you worked successfully in a team.",
        "How do you handle failure or criticism?"
    ]
}

# ==========================================
# DAY 40 - EXPECTED ANSWER BANK
# ==========================================

ANSWER_BANK = {

    # PYTHON

    "What is Python and what are its main features?": {
        "expected_answer": "Python is a high-level, interpreted, general-purpose programming language known for its simple syntax, readability, and extensive libraries.",
        "expected_keywords": ["Python", "high-level", "interpreted", "programming language", "simple syntax", "libraries"]
    },

    "What is the difference between a list and a tuple?": {
        "expected_answer": "A list is a mutable collection that allows elements to be changed, whereas a tuple is an immutable collection that cannot be modified after creation.",
        "expected_keywords": ["list", "tuple", "mutable", "immutable", "modify", "collection"]
    },

    "What are Python variables?": {
        "expected_answer": "Variables in Python are names used to store references to objects or values in memory. Python variables do not require explicit type declarations.",
        "expected_keywords": ["variables", "store", "values", "objects", "memory", "dynamic typing"]
    },

    "Explain decorators in Python.": {
        "expected_answer": "Decorators are functions that modify or extend the behaviour of another function or method without changing its original source code. They commonly use the @ syntax.",
        "expected_keywords": ["decorators", "functions", "modify", "behaviour", "wrapper", "@ syntax"]
    },

    "What is the difference between shallow copy and deep copy?": {
        "expected_answer": "A shallow copy creates a new object but shares references to nested objects. A deep copy recursively creates copies of nested objects as well.",
        "expected_keywords": ["shallow copy", "deep copy", "nested objects", "references", "independent copy"]
    },

    "How does exception handling work in Python?": {
        "expected_answer": "Python handles exceptions using try and except blocks. The finally block executes cleanup code, while else executes when no exception occurs.",
        "expected_keywords": ["exception", "try", "except", "finally", "error handling"]
    },

    "Explain Python memory management and garbage collection.": {
        "expected_answer": "Python manages memory automatically using techniques such as reference counting and garbage collection. The garbage collector helps identify and remove unreachable objects, including reference cycles.",
        "expected_keywords": ["memory management", "garbage collection", "reference counting", "unreachable objects", "memory"]
    },

    "How do Python generators improve memory efficiency?": {
        "expected_answer": "Generators produce values one at a time using the yield keyword instead of storing an entire sequence in memory. This makes them memory efficient for large datasets.",
        "expected_keywords": ["generators", "yield", "one at a time", "memory efficient", "large datasets"]
    },

    "Explain multithreading and multiprocessing in Python.": {
        "expected_answer": "Multithreading uses multiple threads within one process that share memory. Multiprocessing uses separate processes with independent memory spaces and can execute CPU-bound tasks in parallel.",
        "expected_keywords": ["multithreading", "multiprocessing", "threads", "processes", "shared memory", "parallel execution"]
    },

    # JAVA

    "What is Java?": {
        "expected_answer": "Java is a high-level, object-oriented programming language designed to be platform independent through the Java Virtual Machine.",
        "expected_keywords": ["Java", "object-oriented", "platform independent", "JVM"]
    },

    "What is the difference between JDK, JRE and JVM?": {
        "expected_answer": "JVM executes Java bytecode. JRE provides the JVM and libraries needed to run Java applications. JDK includes the JRE and development tools needed to develop Java applications.",
        "expected_keywords": ["JDK", "JRE", "JVM", "bytecode", "development tools"]
    },

    "What is a class and an object in Java?": {
        "expected_answer": "A class is a blueprint that defines properties and methods. An object is an instance of a class.",
        "expected_keywords": ["class", "object", "blueprint", "instance", "methods"]
    },

    "Explain method overloading and method overriding.": {
        "expected_answer": "Method overloading means defining multiple methods with the same name but different parameter lists. Method overriding occurs when a subclass provides its own implementation of an inherited method.",
        "expected_keywords": ["overloading", "overriding", "parameters", "subclass", "inheritance"]
    },

    "What is the difference between an abstract class and an interface?": {
        "expected_answer": "An abstract class can contain abstract and concrete methods as well as instance fields. An interface defines a contract that classes implement and can also contain default and static methods.",
        "expected_keywords": ["abstract class", "interface", "methods", "implementation", "contract"]
    },

    "Explain exception handling in Java.": {
        "expected_answer": "Java handles exceptions using try, catch, finally, throw and throws. These mechanisms help detect and manage runtime errors.",
        "expected_keywords": ["exception", "try", "catch", "finally", "throw", "throws"]
    },

    "Explain Java multithreading and synchronization.": {
        "expected_answer": "Multithreading allows multiple threads to execute within a program. Synchronization controls access to shared resources to prevent race conditions.",
        "expected_keywords": ["multithreading", "threads", "synchronization", "shared resources", "race conditions"]
    },

    "How does garbage collection work in Java?": {
        "expected_answer": "Java garbage collection automatically identifies objects that are no longer reachable and reclaims their memory.",
        "expected_keywords": ["garbage collection", "memory", "objects", "unreachable", "heap"]
    },

    "Explain the Java Collections Framework.": {
        "expected_answer": "The Java Collections Framework provides interfaces and classes to store and manipulate groups of objects, including List, Set, Queue and Map.",
        "expected_keywords": ["Collections Framework", "List", "Set", "Queue", "Map", "objects"]
    },

    # JAVASCRIPT

    "What is JavaScript?": {
        "expected_answer": "JavaScript is a high-level programming language commonly used to create interactive and dynamic web applications.",
        "expected_keywords": ["JavaScript", "programming language", "interactive", "dynamic", "web applications"]
    },

    "What are variables in JavaScript?": {
        "expected_answer": "Variables are named identifiers used to store data values. JavaScript provides var, let and const for declaring variables.",
        "expected_keywords": ["variables", "data", "var", "let", "const", "values"]
    },

    "What is the difference between let and const?": {
        "expected_answer": "Both let and const are block-scoped. A let variable can be reassigned, while a const variable cannot be reassigned after initialization.",
        "expected_keywords": ["let", "const", "block-scoped", "reassigned", "initialization"]
    },

    "Explain closures in JavaScript.": {
        "expected_answer": "A closure is a function that retains access to variables from its outer lexical scope even after the outer function has finished executing.",
        "expected_keywords": ["closure", "function", "outer scope", "lexical scope", "variables"]
    },

    "What is the difference between == and ===?": {
        "expected_answer": "The == operator compares values after type coercion, while === compares both value and type without type coercion.",
        "expected_keywords": ["==", "===", "equality", "type coercion", "value", "type"]
    },

    "Explain promises and async/await.": {
        "expected_answer": "A Promise represents the eventual success or failure of an asynchronous operation. Async and await provide a cleaner syntax for working with promises.",
        "expected_keywords": ["promises", "async", "await", "asynchronous", "resolve", "reject"]
    },

    "Explain the JavaScript event loop.": {
        "expected_answer": "The event loop coordinates asynchronous callbacks by checking the call stack and processing queued tasks when the stack is available. Promise callbacks are handled through the microtask queue.",
        "expected_keywords": ["event loop", "call stack", "callbacks", "task queue", "microtask queue"]
    },

    "How does prototypal inheritance work?": {
        "expected_answer": "JavaScript objects can inherit properties and methods from other objects through the prototype chain.",
        "expected_keywords": ["prototypal inheritance", "objects", "prototype", "properties", "methods", "prototype chain"]
    },

    "Explain event delegation in JavaScript.": {
        "expected_answer": "Event delegation attaches a single event listener to a parent element to handle events from its child elements using event bubbling.",
        "expected_keywords": ["event delegation", "event listener", "parent element", "child elements", "event bubbling"]
    },

    # REACT

    "What is React?": {
        "expected_answer": "React is a JavaScript library used to build interactive user interfaces, especially for single-page applications.",
        "expected_keywords": ["React", "JavaScript", "library", "user interfaces", "components"]
    },

    "What are components in React?": {
        "expected_answer": "Components are reusable and independent building blocks of a React user interface. They can be functional or class components.",
        "expected_keywords": ["components", "reusable", "building blocks", "user interface", "functional"]
    },

    "What is JSX?": {
        "expected_answer": "JSX is a JavaScript syntax extension that allows developers to write HTML-like markup inside JavaScript code.",
        "expected_keywords": ["JSX", "JavaScript", "syntax extension", "HTML-like", "markup"]
    },

    "What is the useState hook?": {
        "expected_answer": "The useState hook is a React Hook that allows functional components to add and manage state.",
        "expected_keywords": ["useState", "React Hook", "functional components", "state", "update"]
    },

    "Explain the useEffect hook.": {
        "expected_answer": "The useEffect hook allows functional components to perform side effects such as API calls, subscriptions and updating the document title.",
        "expected_keywords": ["useEffect", "side effects", "API calls", "dependencies", "cleanup"]
    },

    "What is the difference between props and state?": {
        "expected_answer": "Props are read-only data passed from a parent component to a child component, while state is data managed within a component that can change over time.",
        "expected_keywords": ["props", "state", "parent", "child", "read-only", "change"]
    },

    "Explain React's virtual DOM.": {
        "expected_answer": "The virtual DOM is a lightweight representation of the real DOM. React compares virtual DOM changes and updates the necessary parts of the real DOM.",
        "expected_keywords": ["virtual DOM", "real DOM", "lightweight", "comparison", "updates"]
    },

    "How can you optimize React application performance?": {
        "expected_answer": "React performance can be improved using memoization techniques such as React.memo, useMemo and useCallback, avoiding unnecessary renders and optimizing component structure.",
        "expected_keywords": ["performance", "React.memo", "useMemo", "useCallback", "unnecessary renders"]
    },

    "Explain React component lifecycle concepts.": {
        "expected_answer": "React component lifecycle describes the mounting, updating and unmounting phases. Hooks such as useEffect allow functional components to handle lifecycle-related side effects.",
        "expected_keywords": ["lifecycle", "mounting", "updating", "unmounting", "useEffect"]
    },

    # MONGODB

    "What is MongoDB?": {
        "expected_answer": "MongoDB is a NoSQL document-oriented database that stores data in flexible BSON documents.",
        "expected_keywords": ["MongoDB", "NoSQL", "document-oriented", "BSON", "database"]
    },

    "What is a document in MongoDB?": {
        "expected_answer": "A document is a record in MongoDB that stores data as field-value pairs in BSON format.",
        "expected_keywords": ["document", "record", "field-value pairs", "BSON", "data"]
    },

    "What is the difference between SQL and MongoDB?": {
        "expected_answer": "SQL databases generally use relational tables with structured schemas, whereas MongoDB is a document-oriented NoSQL database that stores data in BSON documents.",
        "expected_keywords": ["SQL", "MongoDB", "relational", "tables", "NoSQL", "BSON"]
    },

    "What is the aggregation pipeline in MongoDB?": {
        "expected_answer": "The aggregation pipeline processes documents through multiple stages such as match, group, sort and project to transform and analyze data.",
        "expected_keywords": ["aggregation pipeline", "stages", "match", "group", "sort", "project"]
    },

    "Explain indexing in MongoDB.": {
        "expected_answer": "Indexes are data structures that help MongoDB locate documents efficiently and improve query performance, although they require additional storage and maintenance.",
        "expected_keywords": ["indexing", "indexes", "query performance", "documents", "storage"]
    },

    "What is the difference between find() and findOne()?": {
        "expected_answer": "The find() method returns a cursor containing all matching documents, whereas findOne() returns the first matching document or null.",
        "expected_keywords": ["find()", "findOne()", "cursor", "documents", "first matching document"]
    },

    "Explain MongoDB replication.": {
        "expected_answer": "Replication maintains multiple copies of data across servers using a replica set, providing redundancy and high availability.",
        "expected_keywords": ["replication", "replica set", "copies", "redundancy", "high availability"]
    },

    "How does MongoDB sharding work?": {
        "expected_answer": "Sharding distributes data across multiple servers called shards to support horizontal scaling and handle large datasets.",
        "expected_keywords": ["sharding", "shards", "distributes data", "horizontal scaling", "large datasets"]
    },

    "How would you optimize a slow MongoDB query?": {
        "expected_answer": "A slow MongoDB query can be optimized by analyzing its execution plan, creating appropriate indexes, reducing unnecessary returned fields and improving query structure.",
        "expected_keywords": ["query optimization", "execution plan", "indexes", "fields", "performance"]
    },

    # MACHINE LEARNING

    "What is Machine Learning?": {
        "expected_answer": "Machine Learning is a branch of Artificial Intelligence that enables computers to learn patterns from data and make predictions or decisions without being explicitly programmed for every task.",
        "expected_keywords": ["Machine Learning", "Artificial Intelligence", "data", "patterns", "predictions"]
    },

    "What is supervised learning?": {
        "expected_answer": "Supervised learning is a machine learning approach where a model learns from labeled training data containing input-output pairs.",
        "expected_keywords": ["supervised learning", "labeled data", "training data", "input", "output"]
    },

    "What is the difference between AI and Machine Learning?": {
        "expected_answer": "Artificial Intelligence is the broader field of creating systems that perform tasks requiring human-like intelligence. Machine Learning is a subset of AI that learns patterns from data.",
        "expected_keywords": ["Artificial Intelligence", "Machine Learning", "broader field", "subset", "data"]
    },

    "Explain overfitting and underfitting.": {
        "expected_answer": "Overfitting occurs when a model learns training data too closely and performs poorly on unseen data. Underfitting occurs when a model is too simple to capture important patterns in the data.",
        "expected_keywords": ["overfitting", "underfitting", "training data", "unseen data", "model"]
    },

    "What is the difference between classification and regression?": {
        "expected_answer": "Classification predicts discrete categories or classes, whereas regression predicts continuous numerical values.",
        "expected_keywords": ["classification", "regression", "categories", "classes", "continuous values"]
    },

    "What is feature engineering?": {
        "expected_answer": "Feature engineering is the process of selecting, transforming or creating input features from raw data to improve machine learning model performance.",
        "expected_keywords": ["feature engineering", "features", "raw data", "transformation", "model performance"]
    },

    "Explain the bias-variance tradeoff.": {
        "expected_answer": "The bias-variance tradeoff describes the balance between errors caused by overly simple models and errors caused by models that are too sensitive to training data.",
        "expected_keywords": ["bias", "variance", "tradeoff", "model complexity", "generalization"]
    },

    "How does cross-validation help model evaluation?": {
        "expected_answer": "Cross-validation divides data into multiple subsets and trains and evaluates a model across different splits to estimate its ability to generalize to unseen data.",
        "expected_keywords": ["cross-validation", "subsets", "training", "evaluation", "generalization", "unseen data"]
    },

    "How would you handle an imbalanced dataset?": {
        "expected_answer": "An imbalanced dataset can be handled using oversampling, undersampling, class weights and appropriate evaluation metrics such as precision, recall and F1-score.",
        "expected_keywords": ["imbalanced dataset", "oversampling", "undersampling", "class weights", "precision", "recall", "F1-score"]
    },

    # GENERAL INTERVIEW QUESTIONS

    "Tell me about yourself.": {
        "expected_answer": "A good introduction should briefly explain your educational background, technical skills, projects, interests and career goals.",
        "expected_keywords": ["education", "technical skills", "projects", "interests", "career goals"]
    },

    "What are your technical strengths?": {
        "expected_answer": "A good answer should identify relevant technical strengths, mention technologies or programming skills and support them with practical examples.",
        "expected_keywords": ["technical skills", "programming", "technologies", "strengths", "examples"]
    },

    "Describe a project you have worked on.": {
        "expected_answer": "A good project explanation should describe the project's objective, technologies used, personal contribution, challenges and final outcome.",
        "expected_keywords": ["project", "objective", "technologies", "contribution", "challenges", "outcome"]
    },

    "Describe a technical problem you solved.": {
        "expected_answer": "A good answer should explain the technical problem, how it was investigated, the solution implemented and the result achieved.",
        "expected_keywords": ["technical problem", "investigation", "solution", "implementation", "result"]
    },

    "How do you debug errors in your code?": {
        "expected_answer": "Debugging involves reproducing the error, examining error messages, using debugging tools, identifying the root cause, fixing the issue and testing the solution.",
        "expected_keywords": ["debugging", "error messages", "debugging tools", "root cause", "testing"]
    },

    "How do you approach learning a new technology?": {
        "expected_answer": "A good approach includes understanding the fundamentals, studying documentation, practising with small examples and building practical projects.",
        "expected_keywords": ["fundamentals", "documentation", "practice", "examples", "projects"]
    },

    "Describe a challenging technical problem and your solution.": {
        "expected_answer": "A strong answer should explain the challenge, analyze its cause, describe the chosen technical solution and discuss the result and lessons learned.",
        "expected_keywords": ["challenge", "analysis", "technical solution", "result", "lessons learned"]
    },

    "How would you design a scalable software application?": {
        "expected_answer": "A scalable application should use modular architecture, efficient databases, caching, load balancing and monitoring to handle increasing workloads.",
        "expected_keywords": ["scalable", "architecture", "database", "caching", "load balancing", "monitoring"]
    },

        "How do you evaluate different technical solutions?": {
        "expected_answer": "Technical solutions should be evaluated by comparing performance, complexity, cost, scalability, maintainability and suitability for project requirements.",
        "expected_keywords": ["performance", "complexity", "cost", "scalability", "maintainability", "requirements"]
    },

    # HR AND PERSONAL INTERVIEW QUESTIONS

    "Why should we hire you?": {
        "expected_answer": "A strong answer should highlight relevant technical skills, strengths, willingness to learn, problem-solving abilities and how the candidate can contribute to the organization.",
        "expected_keywords": ["skills", "strengths", "learning", "problem-solving", "contribute", "organization"]
    },

    "Why do you want to join our company?": {
        "expected_answer": "A good answer should demonstrate knowledge of the company, interest in its work, career goals and how the candidate's skills align with the company's opportunities.",
        "expected_keywords": ["company", "interest", "career goals", "skills", "opportunities", "growth"]
    },

    "What are your strengths and weaknesses?": {
        "expected_answer": "A good answer should identify genuine strengths with examples and mention a weakness along with steps being taken to improve it.",
        "expected_keywords": ["strengths", "weaknesses", "examples", "improve", "self-awareness"]
    },

    "Where do you see yourself in five years?": {
        "expected_answer": "A good answer should describe realistic career goals, professional growth, development of skills and future contributions to the organization.",
        "expected_keywords": ["career goals", "professional growth", "skills", "future", "contributions"]
    },

    "Describe a challenge you faced and how you handled it.": {
        "expected_answer": "A strong answer should explain the situation, identify the challenge, describe the actions taken and explain the final result and lessons learned.",
        "expected_keywords": ["challenge", "situation", "actions", "solution", "result", "lessons learned"]
    },

    "How do you handle pressure and stressful situations?": {
        "expected_answer": "A good answer should explain how the candidate stays calm, prioritizes tasks, manages time and focuses on finding solutions under pressure.",
        "expected_keywords": ["pressure", "calm", "prioritize", "time management", "solutions"]
    },

    "Tell me about a time you worked successfully in a team.": {
        "expected_answer": "A good answer should describe a team experience, the candidate's contribution, collaboration, communication and the outcome achieved.",
        "expected_keywords": ["teamwork", "collaboration", "communication", "contribution", "outcome"]
    },

    "How do you handle failure or criticism?": {
        "expected_answer": "A strong answer should demonstrate accepting feedback positively, identifying mistakes, learning from experiences and making improvements.",
        "expected_keywords": ["feedback", "mistakes", "learning", "improvement", "positive attitude"]
    }
}


# ==========================================
# RESUME SKILL EXTRACTION
# ==========================================

def extract_skills(resume_text):

    found_skills = []

    for skill in SKILLS_DATABASE:

        pattern = (
            r"(?<![A-Za-z0-9])"
            + re.escape(skill)
            + r"(?![A-Za-z0-9])"
        )

        if re.search(pattern, resume_text, re.IGNORECASE):
            found_skills.append(skill)

    return found_skills


# ==========================================
# DAY 40 - STRUCTURED QUESTION GENERATION
# ==========================================
def generate_questions(skills, difficulty, total_questions):

    selected_questions = []

    introduction_questions = [
        "Tell me about yourself.",
        "Can you briefly introduce yourself and your background?"
    ]

    hr_questions = [
        "Why should we hire you?",
        "Why do you want to join our company?",
        "What are your strengths and weaknesses?",
        "Where do you see yourself in five years?"
    ]

    behavioural_questions = [
        "Describe a challenge you faced and how you handled it.",
        "How do you handle pressure and stressful situations?",
        "Tell me about a time you worked successfully in a team.",
        "How do you handle failure or criticism?"
    ]

    general_questions = {
        "Beginner": [
            "What are your technical strengths?",
            "Describe a project you have worked on."
        ],
        "Intermediate": [
            "Describe a technical problem you solved.",
            "How do you debug errors in your code?",
            "How do you approach learning a new technology?"
        ],
        "Moderate": [
            "Describe a challenging technical problem and your solution.",
            "How would you design a scalable software application?",
            "How do you evaluate different technical solutions?"
        ]
    }

    def add_questions(question_list, limit):

        for question in question_list:

            if question not in selected_questions:
                selected_questions.append(question)

            if len(selected_questions) >= limit:
                break

    # 1. Add introduction question
    # 1. Add only one introduction question
    add_questions(introduction_questions, 1)

    # 2. Calculate the total HR and behavioural questions
    professional_count = min(3, max(0, (total_questions - 1) // 2))

    # Alternate between HR and behavioural questions
    professional_questions = []

    for i in range(4):
        professional_questions.append(hr_questions[i])
        professional_questions.append(behavioural_questions[i])

    # 3. Add HR and behavioural questions
    add_questions(
        professional_questions,
        min(total_questions, len(selected_questions) + professional_count)
    )

    # 4. Add resume-based technical questions
    for skill in skills:

        skill_key = skill.strip().lower()

        if skill_key in QUESTION_BANK:

            available_questions = QUESTION_BANK[skill_key][difficulty]

            for question in available_questions:

                if question not in selected_questions:
                    selected_questions.append(question)

                if len(selected_questions) >= total_questions:
                    break

        if len(selected_questions) >= total_questions:
            break

    # 5. Add general technical questions if needed
    if len(selected_questions) < total_questions:

        add_questions(
            general_questions[difficulty],
            total_questions
        )
    # 6. Attach expected answers and keywords

    generated_questions = []

    for question in selected_questions:

        answer_data = ANSWER_BANK.get(question)

        if answer_data is not None:

            generated_questions.append({
                "question": question,
                "expected_answer": answer_data["expected_answer"],
                "expected_keywords": answer_data["expected_keywords"]
            })

    return generated_questions[:total_questions]
# ==========================================
# DAY 36 - ANSWER EVALUATION
# DAY 37 - ANSWER SCORING
# DAY 38 - FEEDBACK GENERATION
# ==========================================

def generate_feedback(matched_keywords, missing_keywords, performance):

    strengths = []
    improvements = []
    suggestions = []

    if matched_keywords:
        strengths.append(
            "You demonstrated knowledge of: "
            + ", ".join(matched_keywords)
        )
    else:
        strengths.append(
            "You attempted to answer the interview question."
        )

    if missing_keywords:
        improvements.append(
            "Your answer missed these important concepts: "
            + ", ".join(missing_keywords)
        )
    else:
        improvements.append(
            "You covered all the expected keywords."
        )

    if performance == "Excellent":

        suggestions.append(
            "Excellent work! Continue practising advanced technical questions."
        )

    elif performance == "Good":

        suggestions.append(
            "Good performance! Try including more technical details."
        )

    elif performance == "Average":

        suggestions.append(
            "Revise the missing concepts and practise giving more complete answers."
        )

    else:

        suggestions.append(
            "Study the fundamentals and practise explaining concepts in your own words."
        )

    return {
        "strengths": strengths,
        "improvements": improvements,
        "suggestions": suggestions
    }


def evaluate_answer_logic(question, answer, expected_answer, expected_keywords):

    matched_keywords = []
    missing_keywords = []

    # Keyword evaluation
    for keyword in expected_keywords:

        pattern = (
            r"(?<!\w)"
            + re.escape(keyword)
            + r"(?!\w)"
        )

        if re.search(pattern, answer, re.IGNORECASE):
            matched_keywords.append(keyword)
        else:
            missing_keywords.append(keyword)

    total_keywords = len(expected_keywords)

    keyword_coverage = (
        len(matched_keywords) / total_keywords
    ) * 100

    # Text similarity calculation
    similarity = SequenceMatcher(
        None,
        answer.lower().strip(),
        expected_answer.lower().strip()
    ).ratio() * 100

    # Final score calculation
    final_score = (
        similarity * 0.60
        + keyword_coverage * 0.40
    )

    # Performance classification
    if final_score >= 85:
        performance = "Excellent"

    elif final_score >= 70:
        performance = "Good"

    elif final_score >= 50:
        performance = "Average"

    else:
        performance = "Needs Improvement"

    # Generate candidate feedback
    feedback = generate_feedback(
        matched_keywords,
        missing_keywords,
        performance
    )

    return {
        "question": question,
        "candidate_answer": answer,
        "similarity_score": round(similarity, 2),
        "keyword_coverage": round(keyword_coverage, 2),
        "matched_keywords": matched_keywords,
        "missing_keywords": missing_keywords,
        "final_score": round(final_score, 2),
        "performance": performance,
        "feedback": feedback
    }


# ==========================================
# HOME AND HEALTH APIs
# ==========================================

@app.get("/")
def home():

    return {
        "message": "Welcome to SAIRA AI Service!",
        "status": "Running"
    }


@app.get("/health")
def health_check():

    return {
        "success": True,
        "message": "SAIRA AI Service is healthy!"
    }


# ==========================================
# RESUME ANALYSIS API
# ==========================================

@app.post("/analyze-resume")
def analyze_resume(request: ResumeRequest):

    skills = extract_skills(request.resume_text)

    return {
        "success": True,
        "message": "Resume analyzed successfully!",
        "skills_found": skills,
        "total_skills": len(skills)
    }


# ==========================================
# DAY 40 - GENERATE QUESTIONS API
# ==========================================

@app.post("/generate-questions")
def generate_interview_questions(request: QuestionRequest):

    questions = generate_questions(
        request.skills,
        request.difficulty,
        request.total_questions
    )

    return {
        "success": True,
        "message": "Interview questions generated successfully!",
        "total_questions": len(questions),
        "questions": questions
    }


# ==========================================
# DAY 36 - ANSWER EVALUATION API
# ==========================================

@app.post("/evaluate-answer")
def evaluate_candidate_answer(request: AnswerEvaluationRequest):

    result = evaluate_answer_logic(
        request.question,
        request.answer,
        request.expected_answer,
        request.expected_keywords
    )

    return {
        "success": True,
        "message": "Answer evaluated successfully!",
        "evaluation": result
    }


# ==========================================
# RESUME PDF EXTRACTION API
# ==========================================

@app.post("/extract-resume")
async def extract_resume(file: UploadFile = File(...)):

    # Check PDF file type
    if file.content_type != "application/pdf":

        raise HTTPException(
            status_code=400,
            detail="Only PDF files are allowed."
        )

    try:

        file_content = await file.read()

        pdf = PdfReader(BytesIO(file_content))

        extracted_text = ""

        for page in pdf.pages:
            extracted_text += page.extract_text() or ""

        extracted_text = extracted_text.strip()

        if len(extracted_text) < 20:

            raise HTTPException(
                status_code=400,
                detail="Unable to extract sufficient text from this PDF."
            )

        extracted_text = extracted_text[:20000]

        return {
            "success": True,
            "message": "Resume text extracted successfully!",
            "resume_text": extracted_text,
            "total_characters": len(extracted_text),
            "total_pages": len(pdf.pages)
        }

    except HTTPException:
        raise

    except Exception as error:

        raise HTTPException(
            status_code=500,
            detail=f"PDF extraction failed: {str(error)}"
        )