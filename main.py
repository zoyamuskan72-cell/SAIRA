# SAIRA - Smart AI Interviewer
# Day 4: Structured Interview System


# Candidate Information

candidate = {
    "name": "Zoya",
    "age": 20,
    "difficulty": "Intermediate",
    "duration": 20
}


# Available Interview Options

difficulty_levels = ["Beginner", "Intermediate", "Moderate"]

interview_durations = [10, 20, 30]


# Interview Questions

interview_questions = {
    "Beginner": [
        "Tell me about yourself.",
        "What is Python?",
        "What are variables in programming?"
    ],

    "Intermediate": [
        "Explain object-oriented programming.",
        "What is the difference between a list and a tuple?",
        "What is exception handling?"
    ],

    "Moderate": [
        "Explain the working of a REST API.",
        "What is database normalisation?",
        "Explain the concept of multithreading."
    ]
}


# Welcome Function

def welcome_candidate(name):
    print("\nWelcome", name, "!")
    print("I am SAIRA, your AI Interviewer.")


# Interview Configuration Function

def display_interview_settings(candidate):

    print("\n===== INTERVIEW CONFIGURATION =====")

    print("Candidate:", candidate["name"])
    print("Difficulty:", candidate["difficulty"])
    print("Duration:", candidate["duration"], "minutes")


# Question Display Function

def display_questions(difficulty):

    print("\n===== YOUR INTERVIEW QUESTIONS =====")

    questions = interview_questions[difficulty]

    for number, question in enumerate(questions, start=1):
        print(f"Question {number}: {question}")


# Start SAIRA

welcome_candidate(candidate["name"])

display_interview_settings(candidate)

display_questions(candidate["difficulty"])
# Day 5 - SAIRA Performance Analysis

import numpy as np
import pandas as pd

# Previous Interview Scores
scores = np.array([75, 82, 90, 68, 85])

# Calculate Performance Statistics
average_score = np.mean(scores)
highest_score = np.max(scores)
lowest_score = np.min(scores)

print("\n===== SAIRA PERFORMANCE ANALYSIS =====")

print("Interview Scores:", scores)
print("Average Score:", average_score)
print("Highest Score:", highest_score)
print("Lowest Score:", lowest_score)


# Organising Interview Data Using Pandas

interview_data = {
    "Interview": [1, 2, 3, 4, 5],
    "Technical Score": [80, 90, 70, 85, 75],
    "Communication Score": [75, 85, 80, 90, 70]
}

df = pd.DataFrame(interview_data)

print("\n===== INTERVIEW PERFORMANCE TABLE =====")
print(df)

# Calculate Average Category Scores

print("\n===== CATEGORY ANALYSIS =====")

print("Average Technical Score:",
      df["Technical Score"].mean())

print("Average Communication Score:",
      df["Communication Score"].mean())
# Day 6 - SAIRA NLP Text Processing

import re

# Sample Candidate Answer

candidate_answer = """
Python is a Powerful Programming Language!
It is used for developing applications and software.
Python supports Object-Oriented Programming.
"""


# Step 1: Convert text into lowercase

lowercase_text = candidate_answer.lower()


# Step 2: Remove punctuation

cleaned_text = re.sub(r'[^\w\s]', '', lowercase_text)


# Step 3: Tokenization

tokens = cleaned_text.split()


# Step 4: Remove common stopwords

stopwords = [
    "is", "a", "the", "for", "and",
    "it", "of", "to", "in", "are"
]

filtered_words = [
    word for word in tokens
    if word not in stopwords
]


# Step 5: Display NLP Results

print("\n===== SAIRA NLP TEXT ANALYSIS =====")

print("\nOriginal Answer:")
print(candidate_answer)

print("\nLowercase Text:")
print(lowercase_text)

print("\nCleaned Text:")
print(cleaned_text)

print("\nTokens:")
print(tokens)

print("\nFiltered Words:")
print(filtered_words)
# Step 6: Technical Keyword Identification

technical_keywords = [
    "python",
    "programming",
    "applications",
    "software",
    "object-oriented",
    "database",
    "machine learning"
]

identified_keywords = [
    keyword
    for keyword in technical_keywords
    if keyword in candidate_answer.lower()
]

print("\n===== IDENTIFIED TECHNICAL KEYWORDS =====")

print(identified_keywords)
# Day 7 - SAIRA Resume Processing

from pypdf import PdfReader

# Step 1: Open the candidate's resume
reader = PdfReader("sample_resume.pdf")

# Step 2: Create an empty string
extracted_text = ""

# Step 3: Extract text from every page
for page in reader.pages:
    page_text = page.extract_text()

    if page_text:
        extracted_text += page_text + "\n"

# Step 4: Display extracted resume information
print("\n===== SAIRA RESUME EXTRACTION =====")

print(extracted_text)

print("===== RESUME EXTRACTION COMPLETED =====")
# Day 8 - SAIRA Resume Skill Identification

# Step 1: Define a list of technical skills
technical_skills = [
    "python",
    "java",
    "html",
    "css",
    "javascript",
    "sql",
    "machine learning",
    "deep learning",
    "data science",
    "react",
    "node.js",
    "mongodb"
]

# Step 2: Convert extracted resume text to lowercase
resume_text = extracted_text.lower()

# Step 3: Identify skills present in the resume
identified_skills = [
    skill
    for skill in technical_skills
    if re.search(rf"(?<!\w){re.escape(skill)}(?!\w)", resume_text)
]
# Step 4: Display identified skills
print("\n===== SAIRA RESUME SKILL ANALYSIS =====")

print("Identified Technical Skills:")

for skill in identified_skills:
    print("-", skill.title())

print("\nTotal Skills Identified:", len(identified_skills))
# Day 9 - SAIRA Semantic Similarity

from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity

# Step 1: Define the expected and candidate answers

expected_answer = """
Python is a high-level programming language.
It is used for developing applications and software.
"""

candidate_answer = """
Python is a programming language used by developers
to build software applications.
"""

# Step 2: Convert text into numerical vectors

vectorizer = TfidfVectorizer()

text_vectors = vectorizer.fit_transform([
    expected_answer,
    candidate_answer
])

# Step 3: Calculate cosine similarity

similarity_score = cosine_similarity(
    text_vectors[0:1],
    text_vectors[1:2]
)[0][0]

# Step 4: Convert score into percentage

similarity_percentage = similarity_score * 100

# Step 5: Display results

print("\n===== SAIRA ANSWER SIMILARITY ANALYSIS =====")

print("Expected Answer:")
print(expected_answer)

print("Candidate Answer:")
print(candidate_answer)

print("Similarity Score:", round(similarity_percentage, 2), "%")
# Stage 2 - Test 1: Improved Skill Identification

import re

test_resume_text = """
I have experience with JavaScript, React and MongoDB.
"""

test_resume_text = test_resume_text.lower()

test_skills = [
    "java",
    "javascript",
    "react",
    "mongodb"
]

test_identified_skills = [
    skill
    for skill in test_skills
    if re.search(rf"(?<!\w){re.escape(skill)}(?!\w)", test_resume_text)
]

print("\n===== IMPROVED SKILL IDENTIFICATION TEST =====")
print("Test Resume:", test_resume_text)
print("Identified Skills:", test_identified_skills)
# Stage 2 - Test 2: Answer Similarity Testing

test_cases = [
    {
        "expected": "Python is a programming language.",
        "candidate": "Python is a programming language."
    },
    {
        "expected": "Python is a programming language.",
        "candidate": "Java is used for software development."
    },
    {
        "expected": "Python is a programming language.",
        "candidate": "Python is used for developing software."
    }
]

print("\n===== SAIRA SIMILARITY TESTING =====")

for number, case in enumerate(test_cases, start=1):

    vectors = vectorizer.fit_transform([
        case["expected"],
        case["candidate"]
    ])

    score = cosine_similarity(
        vectors[0:1],
        vectors[1:2]
    )[0][0]

    print(f"\nTest {number}")
    print("Expected Answer:", case["expected"])
    print("Candidate Answer:", case["candidate"])
    print("Similarity:", round(score * 100, 2), "%")
    # Stage 2 - Test 3: Interview Configuration Testing

test_difficulties = [
    "Beginner",
    "Intermediate",
    "Moderate"
]

print("\n===== SAIRA DIFFICULTY TESTING =====")

for difficulty in test_difficulties:

    print(f"\nSelected Difficulty: {difficulty}")

    questions = interview_questions[difficulty]

    for number, question in enumerate(questions, start=1):
        print(f"Question {number}: {question}")

    print("Total Questions:", len(questions))
    # Stage 2 - Test 4: Interview Duration Testing

test_durations = [10, 20, 30]

print("\n===== SAIRA DURATION TESTING =====")

for duration in test_durations:

    if duration in interview_durations:
        print(f"{duration} minutes: Valid duration")
    else:
        print(f"{duration} minutes: Invalid duration")
        # Stage 2 - Test 5: Performance Analysis Testing

import numpy as np
import pandas as pd

# Test interview scores
test_scores = np.array([60, 80, 90, 70, 100])

# Calculate statistics
average = np.mean(test_scores)
highest = np.max(test_scores)
lowest = np.min(test_scores)

# Test category scores
test_data = {
    "Technical": [70, 80, 90, 100, 60],
    "Communication": [80, 90, 70, 90, 70]
}

test_df = pd.DataFrame(test_data)

print("\n===== SAIRA PERFORMANCE TESTING =====")

print("Average Interview Score:", average)
print("Highest Interview Score:", highest)
print("Lowest Interview Score:", lowest)

print("Average Technical Score:",
      test_df["Technical"].mean())

print("Average Communication Score:",
      test_df["Communication"].mean())
# Stage 2 - Test 6: NLP Processing Testing

import re

test_answer = """
PYTHON is a Powerful Programming Language!
It supports Machine Learning and Database Management.
"""

# Convert to lowercase
lowercase_text = test_answer.lower()

# Remove punctuation
cleaned_text = re.sub(r'[^\w\s]', '', lowercase_text)

# Tokenization
tokens = cleaned_text.split()

# Remove stopwords
stopwords = [
    "is", "a", "the", "and", "it", "for"
]

filtered_words = [
    word for word in tokens
    if word not in stopwords
]

# Identify technical keywords
test_keywords = [
    "python",
    "programming",
    "machine learning",
    "database"
]

identified_keywords = [
    keyword
    for keyword in test_keywords
    if re.search(
        rf"(?<!\w){re.escape(keyword)}(?!\w)",
        cleaned_text
    )
]

# Display results
print("\n===== SAIRA NLP TESTING =====")

print("Lowercase Text:", lowercase_text)
print("Cleaned Text:", cleaned_text)
print("Tokens:", tokens)
print("Filtered Words:", filtered_words)
print("Identified Keywords:", identified_keywords)
# Stage 2 - Test 7: Resume PDF Extraction Testing

print("\n===== SAIRA PDF EXTRACTION TEST =====")

# Check total PDF pages
total_pages = len(reader.pages)

print("Total PDF Pages:", total_pages)

# Check whether text was extracted
if extracted_text.strip():
    print("PDF Text Extraction: Successful")
else:
    print("PDF Text Extraction: Failed")

# Check important resume information
test_details = [
    "Alex Johnson",
    "Python",
    "Machine Learning"
]

for detail in test_details:
    if detail.lower() in extracted_text.lower():
        print(f"{detail}: Found")
    else:
        print(f"{detail}: Not Found")
        # Stage 2 - Test 8: Resume Skill Identification Testing

print("\n===== SAIRA SKILL IDENTIFICATION TEST =====")

test_resumes = [
    "I know Python, JavaScript, React and MongoDB.",
    "I have experience with JAVA and MACHINE LEARNING.",
    "I am interested in web development and communication."
]

for index, resume in enumerate(test_resumes, start=1):

    resume = resume.lower()

    identified = [
        skill
        for skill in technical_skills
        if re.search(
            rf"(?<!\w){re.escape(skill)}(?!\w)",
            resume
        )
    ]

    print(f"\nTest Resume {index}:")
    print("Resume:", resume)
    print("Identified Skills:", identified)
    # Stage 2 - Test 9: Answer Similarity Edge Cases

from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity

print("\n===== SAIRA SIMILARITY EDGE CASE TEST =====")


def calculate_similarity(expected, candidate):

    # Check for empty answers
    if not expected.strip() or not candidate.strip():
        return "Invalid: Answer cannot be empty"

    vectorizer = TfidfVectorizer()

    vectors = vectorizer.fit_transform([
        expected,
        candidate
    ])

    similarity = cosine_similarity(
        vectors[0:1],
        vectors[1:2]
    )[0][0]

    return round(similarity * 100, 2)


# Test 1: Identical answers
result1 = calculate_similarity(
    "Python is a programming language",
    "Python is a programming language"
)

# Test 2: Completely unrelated answers
result2 = calculate_similarity(
    "Python supports software development",
    "Elephants live peacefully in forests"
)

# Test 3: Empty candidate answer
result3 = calculate_similarity(
    "Python is a programming language",
    ""
)

print("Test 1 - Identical Answers:", result1)
print("Test 2 - Unrelated Answers:", result2)
print("Test 3 - Empty Answer:", result3)
# Stage 2 - Test 10: Invalid Input Validation

print("\n===== SAIRA INPUT VALIDATION TEST =====")

test_name = "   "
test_difficulty = "Advanced"
test_duration = 45

# Validate candidate name
if not test_name.strip():
    print("Name Validation: Invalid - Name cannot be empty")
else:
    print("Name Validation: Valid")

# Validate difficulty
if test_difficulty not in difficulty_levels:
    print("Difficulty Validation: Invalid - Choose a supported difficulty")
else:
    print("Difficulty Validation: Valid")

# Validate duration
if test_duration not in interview_durations:
    print("Duration Validation: Invalid - Choose 10, 20 or 30 minutes")
else:
    print("Duration Validation: Valid")
    # Day 10 - SAIRA Prompt Engineering

candidate_name = "Alex"
candidate_skills = ["Python", "Machine Learning"]
difficulty = "Beginner"

saira_prompt = f"""
You are SAIRA, a friendly professional AI interviewer.

Candidate Name: {candidate_name}

Candidate Skills: {candidate_skills}

Interview Difficulty: {difficulty}

Generate 5 interview questions based on the
candidate's skills and selected difficulty.

Keep the questions clear and appropriate
for a college student.
"""

print("\n===== SAIRA AI PROMPT =====")
print(saira_prompt)
# Day 10 - Practical Task 2: SAIRA JSON Request

import json

candidate_data = {
    "candidate_name": "Alex",
    "skills": ["Python", "Machine Learning"],
    "difficulty": "Beginner",
    "duration": 20,
    "number_of_questions": 5
}

# Convert Python dictionary into JSON string
json_request = json.dumps(candidate_data, indent=4)

print("\n===== SAIRA JSON REQUEST =====")
print(json_request)

# Convert JSON string back into Python dictionary
converted_data = json.loads(json_request)

print("\n===== SAIRA JSON RESPONSE DATA =====")
print("Candidate:", converted_data["candidate_name"])
print("Skills:", converted_data["skills"])
print("Difficulty:", converted_data["difficulty"])
print("Duration:", converted_data["duration"])
print("Number of Questions:", converted_data["number_of_questions"])
# Day 10 - Practical Task 3: SAIRA AI Request Structure

import json

ai_request = {
    "task": "generate_interview_questions",

    "candidate": {
        "name": "Alex",
        "skills": ["Python", "Machine Learning"]
    },

    "interview_settings": {
        "difficulty": "Beginner",
        "duration": 20,
        "number_of_questions": 5
    },

    "instructions": (
        "Generate 5 interview questions based on "
        "the candidate's skills and selected difficulty. "
        "Keep the questions clear and appropriate "
        "for a college student."
    ),

    "response_format": {
        "type": "JSON",
        "required_field": "questions"
    }
}

json_ai_request = json.dumps(ai_request, indent=4)

print("\n===== SAIRA AI REQUEST STRUCTURE =====")
print(json_ai_request)
# Day 10 - Practical Task 4: Processing AI Response

import json

# Simulated response received from an AI model
ai_response = """
{
    "questions": [
        "What is Python?",
        "What are the main features of Python?",
        "What is a variable in Python?",
        "What is the difference between a list and a tuple?",
        "What is machine learning?"
    ]
}
"""

# Convert JSON response into Python dictionary
response_data = json.loads(ai_response)

# Extract interview questions
generated_questions = response_data["questions"]

print("\n===== SAIRA GENERATED INTERVIEW QUESTIONS =====")

for number, question in enumerate(generated_questions, start=1):
    print(f"Question {number}: {question}")
    # Day 10 - Practical Task 5: AI Response Validation

import json

def process_ai_response(ai_response):

    try:
        response_data = json.loads(ai_response)

        if "questions" not in response_data:
            print("Error: Questions field is missing.")
            return

        questions = response_data["questions"]

        if not isinstance(questions, list):
            print("Error: Questions must be provided as a list.")
            return

        if len(questions) == 0:
            print("Error: No interview questions received.")
            return

        print("\n===== VALIDATED SAIRA QUESTIONS =====")

        for number, question in enumerate(questions, start=1):

            if isinstance(question, str) and question.strip():
                print(f"Question {number}: {question}")
            else:
                print(f"Question {number}: Invalid question skipped.")

    except json.JSONDecodeError:
        print("Error: Invalid JSON response.")


# Test 1: Valid response
valid_response = """
{
    "questions": [
        "What is Python?",
        "What is machine learning?"
    ]
}
"""

process_ai_response(valid_response)
# Test 2: Missing questions field

missing_response = """
{
    "message": "Interview questions generated successfully."
}
"""

print("\n===== TEST 2: MISSING QUESTIONS FIELD =====")
process_ai_response(missing_response)
# Test 3: Invalid questions data type

invalid_type_response = """
{
    "questions": "What is Python?"
}
"""

print("\n===== TEST 3: INVALID DATA TYPE =====")
process_ai_response(invalid_type_response)
# Test 4: Empty questions list

empty_response = """
{
    "questions": []
}
"""

print("\n===== TEST 4: EMPTY QUESTIONS LIST =====")
process_ai_response(empty_response)
# Test 5: Invalid JSON response

malformed_response = """
{
    "questions": [
        "What is Python?",
        "What is machine learning?"
    
"""

print("\n===== TEST 5: INVALID JSON =====")
process_ai_response(malformed_response)
# DAY 11 - TASK 1: Dynamic AI Prompt Generation

# DAY 11 - TASK 6: Improved Dynamic Interview Prompt

def generate_interview_prompt(
    candidate_name,
    candidate_skills,
    difficulty,
    duration,
    number_of_questions
):

    prompt = f"""
    You are SAIRA, a friendly and professional AI interviewer.

    Candidate Name: {candidate_name}

    Candidate Skills: {candidate_skills}

    Interview Difficulty: {difficulty}

    Interview Duration: {duration} minutes

    Number of Questions: {number_of_questions}

    Instructions:

    1. Generate questions based on the candidate's technical skills.
    2. Cover all selected skills as evenly as possible.
    3. Follow the selected interview difficulty.
    4. Avoid repeating questions.
    5. Keep questions appropriate for a college student.
    6. Make questions clear and technically relevant.

    Response Requirements:

    Return the response in JSON format.

    Each question must contain:
    - question_number
    - skill
    - difficulty
    - question

    Generate exactly {number_of_questions} questions.
    """

    return prompt


# Test improved prompt

improved_prompt = generate_interview_prompt(
    "Alex",
    ["Python", "Machine Learning", "SQL"],
    "Intermediate",
    20,
    5
)

print("\n===== SAIRA IMPROVED INTERVIEW PROMPT =====")
print(improved_prompt)
# DAY 11 - TASK 2: Testing Another Candidate

second_prompt = generate_interview_prompt(
    "Sarah",
    ["Java", "SQL"],
    "Moderate",
    30,
    10
)

print("\n===== SAIRA SECOND CANDIDATE PROMPT =====")
print(second_prompt)
# DAY 11 - TASK 3: Dynamic AI Request Creation

def create_ai_request(
    candidate_name,
    candidate_skills,
    difficulty,
    duration,
    number_of_questions
):

    prompt = generate_interview_prompt(
        candidate_name,
        candidate_skills,
        difficulty,
        duration,
        number_of_questions
    )

    request = {
        "task": "generate_interview_questions",

        "candidate": {
            "name": candidate_name,
            "skills": candidate_skills
        },

        "interview_settings": {
            "difficulty": difficulty,
            "duration": duration,
            "number_of_questions": number_of_questions
        },

        "instructions": prompt,

        "response_format": {
            "type": "JSON",
            "required_field": "questions"
        }
    }

    return request


# Create request for Sarah

sarah_request = create_ai_request(
    "Sarah",
    ["Java", "SQL"],
    "Moderate",
    30,
    10
)

request_json = json.dumps(sarah_request, indent=4)

print("\n===== SAIRA DYNAMIC AI REQUEST =====")
print(request_json)
# DAY 11 - TASK 4: Interview Settings Validation

def validate_interview_settings(difficulty, duration, number_of_questions):

    valid_difficulties = ["Beginner", "Intermediate", "Moderate"]
    valid_durations = [10, 20, 30]

    if difficulty not in valid_difficulties:
        print("Invalid difficulty level.")
        return False

    if duration not in valid_durations:
        print("Invalid interview duration.")
        return False

    if not isinstance(number_of_questions, int) or isinstance(number_of_questions, bool) or number_of_questions <= 0:
        print("Invalid number of questions.")
        return False

    print("Interview settings validated successfully!")
    return True


# Test valid settings

print("\n===== SAIRA INTERVIEW SETTINGS VALIDATION =====")

validate_interview_settings("Beginner", 20, 5)
# Test 2: Invalid difficulty

print("\n===== TEST 2: INVALID DIFFICULTY =====")

result = validate_interview_settings("Advanced", 20, 5)

print("Validation Result:", result)
# Test 3: Invalid interview duration

print("\n===== TEST 3: INVALID DURATION =====")

result = validate_interview_settings("Beginner", 45, 5)

print("Validation Result:", result)
# Test 4: Invalid number of questions

print("\n===== TEST 4: INVALID QUESTION COUNT =====")

result = validate_interview_settings("Beginner", 20, 0)

print("Validation Result:", result)
# Test 5: Invalid question count data type

print("\n===== TEST 5: INVALID QUESTION COUNT TYPE =====")

result = validate_interview_settings("Beginner", 20, "five")

print("Validation Result:", result)
# DAY 11 - TASK 5: Validated AI Request Creation

def create_validated_ai_request(
    candidate_name,
    candidate_skills,
    difficulty,
    duration,
    number_of_questions
):

    is_valid = validate_interview_settings(
        difficulty,
        duration,
        number_of_questions
    )

    if not is_valid:
        print("SAIRA: AI request creation cancelled.")
        return None

    request = create_ai_request(
        candidate_name,
        candidate_skills,
        difficulty,
        duration,
        number_of_questions
    )

    print("SAIRA: AI request created successfully!")

    return request


# Test with valid candidate information

print("\n===== VALIDATED AI REQUEST TEST =====")

validated_request = create_validated_ai_request(
    "Alex",
    ["Python", "Machine Learning"],
    "Beginner",
    20,
    5
)

if validated_request is not None:
    print("Candidate:", validated_request["candidate"]["name"])
    print("Difficulty:", validated_request["interview_settings"]["difficulty"])
    # Test 2: Reject invalid AI request

print("\n===== INVALID AI REQUEST TEST =====")

invalid_request = create_validated_ai_request(
    "Alex",
    ["Python", "Machine Learning"],
    "Advanced",
    20,
    5
)

print("Request Result:", invalid_request)
# DAY 11 - TASK 7: Validate Generated Questions

def validate_generated_questions(questions, expected_count):

    if not isinstance(questions, list):
        return False

    if len(questions) != expected_count:
        return False

    required_fields = [
        "question_number",
        "skill",
        "difficulty",
        "question"
    ]

    for question in questions:

        if not isinstance(question, dict):
            return False

        for field in required_fields:
            if field not in question:
                return False

    return True


# Sample AI-generated questions

sample_questions = [
    {
        "question_number": 1,
        "skill": "Python",
        "difficulty": "Intermediate",
        "question": "What are Python decorators?"
    },
    {
        "question_number": 2,
        "skill": "Machine Learning",
        "difficulty": "Intermediate",
        "question": "What is overfitting?"
    }
]

# Validate questions

is_valid = validate_generated_questions(sample_questions, 2)

print("\n===== SAIRA QUESTION VALIDATION =====")

if is_valid:
    print("Generated questions are valid.")
else:
    print("Generated questions are invalid.")
    # DAY 11 - TASK 8: Display Generated Questions

def display_generated_questions(questions):

    print("\n===== SAIRA INTERVIEW QUESTIONS =====")

    for question in questions:

        print(f"\nQuestion {question['question_number']}")
        print(f"Skill: {question['skill']}")
        print(f"Difficulty: {question['difficulty']}")
        print(f"Question: {question['question']}")


# Display validated questions

if is_valid:
    display_generated_questions(sample_questions)
    # DAY 11 - TASK 9: Complete Question Processing

def process_interview_questions(questions, expected_count):

    print("\n===== SAIRA QUESTION PROCESSING =====")

    is_valid = validate_generated_questions(
        questions,
        expected_count
    )

    if is_valid:
        print("Question validation successful.")

        display_generated_questions(questions)

    else:
        print("Invalid questions detected.")
        print("SAIRA cannot start the interview.")


# Process sample questions

process_interview_questions(sample_questions, 2)
# DAY 11 - TASK 10: Invalid Question Handling

invalid_questions = [
    {
        "question_number": 1,
        "difficulty": "Beginner",
        "question": "What is Python?"
    }
]

print("\n===== SAIRA INVALID QUESTION TEST =====")

#process_interview_questions(invalid_questions, 1)
# DAY 11 - TASK 10: Invalid Question Handling

invalid_questions = [
    {
        "question_number": 1,
        "difficulty": "Beginner",
        "question": "What is Python?"
    }
]

print("\n===== SAIRA INVALID QUESTION TEST =====")

process_interview_questions(invalid_questions, 1)
# DAY 11 - TASK 11: Complete Interview Workflow

def run_interview_workflow(
    candidate_name,
    candidate_skills,
    difficulty,
    duration,
    number_of_questions,
    generated_questions
):

    print("\n===== SAIRA INTERVIEW WORKFLOW =====")

    # Step 1: Validate settings and create AI request

    ai_request = create_validated_ai_request(
        candidate_name,
        candidate_skills,
        difficulty,
        duration,
        number_of_questions
    )

    if ai_request is None:
        print("Interview workflow stopped.")
        return

    print("\nAI request created successfully.")

    # Step 2: Process generated questions

    process_interview_questions(
        generated_questions,
        number_of_questions
    )


# Run the complete workflow

run_interview_workflow(
    "Alex",
    ["Python", "Machine Learning"],
    "Intermediate",
    20,
    2,
    sample_questions
)
# DAY 12 - TASK 1: Answer Evaluation Data

interview_question = "What is Python?"

expected_answer = """
Python is a high-level, interpreted programming language.
It is used to develop applications, automate tasks
and perform data analysis.
"""

candidate_answer = """
Python is a programming language used to develop
software applications and automate tasks.
"""

print("\n===== SAIRA ANSWER EVALUATION =====")

print("Interview Question:", interview_question)

print("\nExpected Answer:")
print(expected_answer)

print("\nCandidate Answer:")
print(candidate_answer)
# DAY 12 - TASK 2: Answer Preprocessing

import re

def preprocess_answer(answer):

    answer = answer.lower()

    answer = re.sub(r"[^a-z0-9\s]", "", answer)

    answer = re.sub(r"\s+", " ", answer)

    return answer.strip()


cleaned_expected_answer = preprocess_answer(expected_answer)

cleaned_candidate_answer = preprocess_answer(candidate_answer)


print("\n===== SAIRA PREPROCESSED ANSWERS =====")

print("\nCleaned Expected Answer:")
print(cleaned_expected_answer)

print("\nCleaned Candidate Answer:")
print(cleaned_candidate_answer)
# DAY 12 - TASK 3: Answer Similarity

from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity

vectorizer = TfidfVectorizer()

answer_vectors = vectorizer.fit_transform([
    cleaned_expected_answer,
    cleaned_candidate_answer
])

similarity = cosine_similarity(
    answer_vectors[0:1],
    answer_vectors[1:2]
)[0][0]

similarity_percentage = similarity * 100

print("\n===== SAIRA ANSWER SIMILARITY =====")

print(f"Similarity Score: {similarity_percentage:.2f}%")
# DAY 12 - TASK 4: Identify Missing Keywords

expected_keywords = [
    "high-level",
    "interpreted",
    "programming language",
    "applications",
    "automate tasks",
    "data analysis"
]

missing_keywords = []

for keyword in expected_keywords:
    if keyword not in cleaned_candidate_answer:
        missing_keywords.append(keyword)

print("\n===== SAIRA MISSING KEYWORDS =====")

if missing_keywords:
    print("Missing Technical Keywords:")

    for keyword in missing_keywords:
        print("-", keyword)

else:
    print("All important keywords are present.")
    # DAY 12 - TASK 5: Calculate Keyword Coverage

total_keywords = len(expected_keywords)

matched_keywords = total_keywords - len(missing_keywords)

keyword_coverage = (
    matched_keywords / total_keywords
) * 100

print("\n===== SAIRA KEYWORD COVERAGE =====")

print("Total Keywords:", total_keywords)
print("Matched Keywords:", matched_keywords)
print("Missing Keywords:", len(missing_keywords))

print(f"Keyword Coverage: {keyword_coverage:.2f}%")
# DAY 12 - TASK 6: Generate Basic Answer Feedback

def generate_answer_feedback(similarity, keyword_coverage, missing_keywords):

    print("\n===== SAIRA ANSWER FEEDBACK =====")

    if similarity >= 70:
        print("Good answer similarity.")
    else:
        print("Your answer could include more relevant information.")

    if keyword_coverage >= 70:
        print("Good technical keyword coverage.")
    else:
        print("Some important technical concepts are missing.")

    if missing_keywords:
        print("\nConcepts to improve:")

        for keyword in missing_keywords:
            print("-", keyword)

    print("\nKeep practising to improve your technical answers!")


generate_answer_feedback(
    similarity_percentage,
    keyword_coverage,
    missing_keywords
)
# DAY 12 - TASK 7: Display Improved Answer

def display_improved_answer(expected_answer):

    print("\n===== SAIRA SUGGESTED ANSWER =====")

    print("A more complete answer would be:")

    print(expected_answer)


display_improved_answer(expected_answer)
# DAY 12 - TASK 8: Preliminary Answer Score

similarity_weight = 0.60
keyword_weight = 0.40

answer_score = (
    similarity_percentage * similarity_weight
    +
    keyword_coverage * keyword_weight
)

print("\n===== SAIRA PRELIMINARY ANSWER SCORE =====")

print(f"Similarity: {similarity_percentage:.2f}%")
print(f"Keyword Coverage: {keyword_coverage:.2f}%")

print(f"Preliminary Score: {answer_score:.2f}/100")
# DAY 12 - TASK 9: Answer Performance Classification

def classify_answer_performance(score):

    if score >= 85:
        return "Excellent"

    elif score >= 70:
        return "Good"

    elif score >= 50:
        return "Average"

    else:
        return "Needs Improvement"


performance_level = classify_answer_performance(answer_score)

print("\n===== SAIRA PERFORMANCE LEVEL =====")

print("Answer Score:", round(answer_score, 2))
print("Performance Level:", performance_level)
# DAY 12 - TASK 10: Complete Evaluation Report

def generate_evaluation_report():

    print("\n========== SAIRA EVALUATION REPORT ==========")

    print("\nInterview Question:")
    print(interview_question)

    print("\nCandidate's Answer:")
    print(candidate_answer)

    print("\nEvaluation Results:")
    print(f"Similarity: {similarity_percentage:.2f}%")
    print(f"Keyword Coverage: {keyword_coverage:.2f}%")
    print(f"Preliminary Score: {answer_score:.2f}/100")

    print("\nPerformance Level:")
    print(performance_level)

    print("\nMissing Concepts:")
    for keyword in missing_keywords:
        print("-", keyword)

    print("\nSuggested Answer:")
    print(expected_answer)

    print("\n===============================================")


generate_evaluation_report()
# DAY 12 - TASK 11: Reusable Answer Evaluation

def evaluate_candidate_answer(
    question,
    expected_answer,
    candidate_answer,
    expected_keywords
):

    # Preprocess answers
    clean_expected = preprocess_answer(expected_answer)
    clean_candidate = preprocess_answer(candidate_answer)

    # Calculate similarity
    vectorizer = TfidfVectorizer()

    vectors = vectorizer.fit_transform([
        clean_expected,
        clean_candidate
    ])

    similarity = cosine_similarity(
        vectors[0:1],
        vectors[1:2]
    )[0][0] * 100

    # Identify missing keywords
    missing = []

    for keyword in expected_keywords:
        if keyword not in clean_candidate:
            missing.append(keyword)

    # Calculate keyword coverage
    total = len(expected_keywords)
    matched = total - len(missing)

    coverage = (matched / total) * 100 if total > 0 else 0

    # Calculate preliminary score
    score = (similarity * 0.60) + (coverage * 0.40)

    # Classify performance
    level = classify_answer_performance(score)

    # Return evaluation results
    return {
        "question": question,
        "similarity": round(similarity, 2),
        "keyword_coverage": round(coverage, 2),
        "score": round(score, 2),
        "performance": level,
        "missing_keywords": missing
    }


# Evaluate a candidate's answer

evaluation = evaluate_candidate_answer(
    "What is Python?",
    expected_answer,
    candidate_answer,
    expected_keywords
)

print("\n===== SAIRA REUSABLE EVALUATION =====")

for key, value in evaluation.items():
    print(f"{key}: {value}")
    # DAY 12 - TASK 12: Multiple Answer Evaluation

interview_answers = [
    {
        "question": "What is Python?",
        "expected_answer": """
        Python is a high-level interpreted programming language.
        It is used for software development and data analysis.
        """,
        "candidate_answer": """
        Python is a programming language used for software development.
        """,
        "keywords": [
            "high-level",
            "interpreted",
            "programming language",
            "software development",
            "data analysis"
        ]
    },

    {
        "question": "What is Machine Learning?",
        "expected_answer": """
        Machine Learning is a branch of artificial intelligence
        that enables computers to learn from data.
        """,
        "candidate_answer": """
        Machine Learning allows computers to learn from data.
        """,
        "keywords": [
            "artificial intelligence",
            "computers",
            "learn",
            "data"
        ]
    },

    {
        "question": "What is HTML?",
        "expected_answer": """
        HTML stands for HyperText Markup Language.
        It is used to structure content on web pages.
        """,
        "candidate_answer": """
        HTML is a markup language used to create web page structures.
        """,
        "keywords": [
            "hypertext markup language",
            "markup language",
            "web pages",
            "structure"
        ]
    }
]


# Evaluate all interview answers

individual_scores = []

for answer in interview_answers:

    result = evaluate_candidate_answer(
        answer["question"],
        answer["expected_answer"],
        answer["candidate_answer"],
        answer["keywords"]
    )

    individual_scores.append(result["score"])

    print("\nQuestion:", result["question"])
    print("Score:", result["score"])
    print("Performance:", result["performance"])


# Calculate overall interview score

overall_score = sum(individual_scores) / len(individual_scores)

print("\n===== SAIRA OVERALL INTERVIEW PERFORMANCE =====")
print("Total Questions:", len(interview_answers))
print("Individual Scores:", individual_scores)
print(f"Overall Interview Score: {overall_score:.2f}/100")
print("Overall Performance:", classify_answer_performance(overall_score))
# DAY 12 - TASK 13: Overall Interview Feedback Report

def generate_overall_feedback(
    interview_answers,
    individual_scores,
    overall_score
):

    print("\n========== SAIRA INTERVIEW FEEDBACK ==========")

    print("\nTotal Questions:", len(interview_answers))

    print("\nIndividual Question Performance:")

    for index, answer in enumerate(interview_answers):

        print(f"\nQuestion {index + 1}: {answer['question']}")
        print(f"Score: {individual_scores[index]:.2f}/100")

        if individual_scores[index] >= 70:
            print("Result: Good performance")
        else:
            print("Result: Needs improvement")

    print("\nOverall Interview Score:")
    print(f"{overall_score:.2f}/100")

    print("\nOverall Performance:")
    print(classify_answer_performance(overall_score))

    # Identify strengths
    strengths = []

    for index, score in enumerate(individual_scores):

        if score >= 70:
            strengths.append(interview_answers[index]["question"])

    print("\nStrengths:")

    if strengths:
        for strength in strengths:
            print("-", strength)
    else:
        print("Keep practising to develop stronger technical answers.")

    # Identify improvement areas
    improvement_areas = []

    for index, score in enumerate(individual_scores):

        if score < 70:
            improvement_areas.append(interview_answers[index]["question"])

    print("\nAreas to Improve:")

    if improvement_areas:
        for area in improvement_areas:
            print("-", area)
    else:
        print("Excellent! No immediate improvement areas identified.")

    print("\nSuggestion:")
    print("Practise explaining technical concepts clearly")
    print("and include important concepts in your answers.")

    print("\n===============================================")


# Generate the overall feedback report

generate_overall_feedback(
    interview_answers,
    individual_scores,
    overall_score
)
# DAY 12 - TASK 14: Store Complete Evaluation Results

all_evaluation_results = []

for answer in interview_answers:

    result = evaluate_candidate_answer(
        answer["question"],
        answer["expected_answer"],
        answer["candidate_answer"],
        answer["keywords"]
    )

    all_evaluation_results.append(result)


# Display missing concepts for each answer

print("\n===== SAIRA MISSING CONCEPT ANALYSIS =====")

for index, result in enumerate(all_evaluation_results):

    print(f"\nQuestion {index + 1}: {result['question']}")

    print("Missing Concepts:")

    if result["missing_keywords"]:

        for keyword in result["missing_keywords"]:
            print("-", keyword)

    else:
        print("No missing concepts identified.")
        # DAY 12 - TASK 15: Complete Interview Feedback Report

def generate_complete_report(results):

    scores = [result["score"] for result in results]

    overall_score = sum(scores) / len(scores)

    print("\n========== SAIRA COMPLETE INTERVIEW REPORT ==========")

    print("\nTotal Questions:", len(results))

    print("\nIndividual Evaluation:")

    for index, result in enumerate(results):

        print(f"\nQuestion {index + 1}: {result['question']}")
        print(f"Score: {result['score']}/100")
        print("Performance:", result["performance"])

        print("Missing Concepts:")

        if result["missing_keywords"]:

            for keyword in result["missing_keywords"]:
                print("-", keyword)

        else:
            print("No missing concepts identified.")

    print("\nOverall Interview Score:")
    print(f"{overall_score:.2f}/100")

    print("\nOverall Performance:")
    print(classify_answer_performance(overall_score))

    print("\nStrengths:")

    strengths = [
        result["question"]
        for result in results
        if result["score"] >= 70
    ]

    if strengths:
        for strength in strengths:
            print("-", strength)
    else:
        print("Continue practising to build your strengths.")

    print("\nImprovement Areas:")

    improvements = [
        result["question"]
        for result in results
        if result["score"] < 70
    ]

    for improvement in improvements:
        print("-", improvement)

    print("\nFinal Suggestion:")
    print("Revise the missing concepts and practise explaining")
    print("technical topics using clear and complete answers.")

    print("\n======================================================")


# Generate the complete report

generate_complete_report(all_evaluation_results)
# DAY 12 - TASK 16: Save Interview Results as JSON

import json

# Prepare interview report data

report_data = {
    "candidate_name": candidate_name,
    "total_questions": len(all_evaluation_results),
    "overall_score": round(float(overall_score), 2),
    "overall_performance": classify_answer_performance(overall_score),

    "individual_results": []
}

# Add individual evaluation results

for result in all_evaluation_results:

    question_data = {
        "question": result["question"],
        "similarity": float(result["similarity"]),
        "keyword_coverage": float(result["keyword_coverage"]),
        "score": float(result["score"]),
        "performance": result["performance"],
        "missing_concepts": result["missing_keywords"]
    }

    report_data["individual_results"].append(question_data)


# Save report into a JSON file

with open("interview_report.json", "w") as file:
    json.dump(report_data, file, indent=4)

print("\n===== SAIRA JSON REPORT SAVED =====")
print("Interview report saved successfully!")
print("File Name: interview_report.json")
# DAY 12 - TASK 17: Read Saved Interview Results

import json

try:

    with open("interview_report.json", "r") as file:

        saved_report = json.load(file)

    print("\n===== SAIRA RETRIEVED INTERVIEW REPORT =====")

    print("Candidate:", saved_report["candidate_name"])

    print("Total Questions:", saved_report["total_questions"])

    print("Overall Score:", saved_report["overall_score"])

    print("Overall Performance:", saved_report["overall_performance"])

    print("\nIndividual Question Results:")

    for result in saved_report["individual_results"]:

        print("\nQuestion:", result["question"])

        print("Score:", result["score"])

        print("Performance:", result["performance"])

        print("Missing Concepts:", result["missing_concepts"])

except FileNotFoundError:

    print("Interview report not found.")
# DAY 12 - TASK 18: Multiple Interview Records

import json
import os


def save_interview_to_history(report):

    history_file = "interview_history.json"

    # Read existing interview history
    if os.path.exists(history_file):

        with open(history_file, "r") as file:
            history = json.load(file)

    else:
        history = []

    # Avoid adding the same demonstration report twice
    if report not in history:

        history.append(report)

        with open(history_file, "w") as file:
            json.dump(history, file, indent=4)

        print("\nInterview record added successfully!")

    else:
        print("\nThis interview record already exists.")


# Save the current interview report

save_interview_to_history(report_data)


# Display interview history

print("\n===== SAIRA INTERVIEW HISTORY =====")

with open("interview_history.json", "r") as file:

    interview_history = json.load(file)

print("Total Interview Records:", len(interview_history))

for index, record in enumerate(interview_history):

    print(f"\nInterview {index + 1}")
    print("Candidate:", record["candidate_name"])
    print("Overall Score:", record["overall_score"])
    print("Performance:", record["overall_performance"])
    # DAY 13 - TASK 1: Performance Descriptions

def get_performance_description(score):

    performance = classify_answer_performance(score)

    descriptions = {
        "Excellent": "Outstanding performance! You demonstrated strong technical knowledge.",
        "Good": "Good performance! You have a solid understanding of the concepts.",
        "Average": "Average performance. You understand some concepts but need more practice.",
        "Needs Improvement": "You need more preparation. Focus on understanding fundamental concepts."
    }

    return performance, descriptions[performance]


# Display performance description

performance, description = get_performance_description(overall_score)

print("\n===== SAIRA PERFORMANCE CLASSIFICATION =====")
print("Overall Score:", overall_score)
print("Performance Level:", performance)
print("Feedback:", description)
# DAY 13 - TASK 2: Individual Question Classification

print("\n===== INDIVIDUAL QUESTION CLASSIFICATION =====")

for result in all_evaluation_results:

    performance, description = get_performance_description(
        result["score"]
    )

    print("\nQuestion:", result["question"])
    print("Score:", result["score"])
    print("Performance:", performance)
    print("Feedback:", description)
    # DAY 13 - TASK 3: Strongest and Weakest Answers

strongest_answer = max(
    all_evaluation_results,
    key=lambda result: result["score"]
)

weakest_answer = min(
    all_evaluation_results,
    key=lambda result: result["score"]
)

print("\n===== SAIRA ANSWER PERFORMANCE ANALYSIS =====")

print("\nStrongest Answer:")
print("Question:", strongest_answer["question"])
print("Score:", strongest_answer["score"])

print("\nWeakest Answer:")
print("Question:", weakest_answer["question"])
print("Score:", weakest_answer["score"])
# DAY 13 - TASK 4: Performance Distribution

performance_count = {
    "Excellent": 0,
    "Good": 0,
    "Average": 0,
    "Needs Improvement": 0
}

for result in all_evaluation_results:

    level = classify_answer_performance(result["score"])

    performance_count[level] += 1

print("\n===== SAIRA PERFORMANCE DISTRIBUTION =====")

for level, count in performance_count.items():

    print(f"{level}: {count} answers")
    # DAY 13 - TASK 5: Overall Performance Summary

def generate_performance_summary(overall_score, performance_count):

    overall_level = classify_answer_performance(overall_score)

    most_common_level = max(
        performance_count,
        key=performance_count.get
    )

    print("\n===== SAIRA OVERALL PERFORMANCE SUMMARY =====")

    print("Overall Score:", round(overall_score, 2), "/100")
    print("Overall Performance:", overall_level)

    print(
        "Most Common Performance Level:",
        most_common_level
    )

    print(
        "Answers in this category:",
        performance_count[most_common_level]
    )

    print("\nSummary:")

    if overall_level == "Excellent":
        print("Outstanding interview! Keep maintaining this performance.")

    elif overall_level == "Good":
        print("Good interview! Continue improving your technical knowledge.")

    elif overall_level == "Average":
        print("You have a basic understanding of the concepts. Focus on improving weaker areas.")

    else:
        print("More preparation is needed. Focus on strengthening your fundamentals.")

    print("===============================================")


generate_performance_summary(overall_score, performance_count)
# DAY 13 - TASK 6: Strengths and Improvement Areas

def identify_strengths_and_improvements(evaluation_results):

    strengths = []
    improvement_areas = []

    for result in evaluation_results:

        performance = classify_answer_performance(result["score"])

        if performance in ["Excellent", "Good"]:
            strengths.append(result["question"])

        else:
            improvement_areas.append(result["question"])

    print("\n===== SAIRA STRENGTHS AND IMPROVEMENT AREAS =====")

    print("\nCandidate Strengths:")

    if strengths:
        for question in strengths:
            print("-", question)
    else:
        print("No strong answers identified yet.")

    print("\nAreas That Need Improvement:")

    if improvement_areas:
        for question in improvement_areas:
            print("-", question)
    else:
        print("No major improvement areas identified.")

    return strengths, improvement_areas


strengths, improvement_areas = identify_strengths_and_improvements(
    all_evaluation_results
)
# DAY 13 - TASK 7: Personalized Improvement Suggestions

def generate_improvement_suggestions(evaluation_results):

    print("\n===== SAIRA IMPROVEMENT SUGGESTIONS =====")

    for result in evaluation_results:

        print("\nQuestion:", result["question"])

        missing = result["missing_keywords"]

        if missing:
            print("You should revise these concepts:")

            for concept in missing:
                print("-", concept)

            print("Suggestion: Study these concepts and practise explaining them in your own words.")

        else:
            print("Good work! No missing concepts identified.")

    print("\n==========================================")


generate_improvement_suggestions(all_evaluation_results)
# DAY 13 - TASK 8: Category-Wise Performance

category_scores = {
    "Technical Knowledge": 65,
    "Answer Relevance": 75,
    "Answer Completeness": 55
}

print("\n===== SAIRA CATEGORY-WISE PERFORMANCE =====")

for category, score in category_scores.items():

    print(f"{category}: {score}/100")

    if score >= 70:
        print("Performance: Good")

    elif score >= 50:
        print("Performance: Average")

    else:
        print("Performance: Needs Improvement")

print("============================================")
# DAY 13 - TASK 9: Combined Category Score

total_category_score = sum(category_scores.values())

number_of_categories = len(category_scores)

combined_category_score = (
    total_category_score / number_of_categories
)

print("\n===== SAIRA COMBINED CATEGORY SCORE =====")

print("Total Category Score:", total_category_score)

print("Number of Categories:", number_of_categories)

print("Combined Category Score:", round(combined_category_score, 2), "/100")

print("=========================================")
# DAY 13 - TASK 10: Strongest and Weakest Categories

strongest_category = max(category_scores, key=category_scores.get)

weakest_category = min(category_scores, key=category_scores.get)

print("\n===== SAIRA CATEGORY ANALYSIS =====")

print("Strongest Category:", strongest_category)
print("Score:", category_scores[strongest_category])

print("\nWeakest Category:", weakest_category)
print("Score:", category_scores[weakest_category])

print("===================================")
# DAY 13 - TASK 11: Category-Wise Feedback

def generate_category_feedback(category_scores):

    print("\n===== SAIRA CATEGORY FEEDBACK =====")

    for category, score in category_scores.items():

        print("\nCategory:", category)
        print("Score:", score)

        if score >= 85:
            print("Feedback: Excellent performance!")

        elif score >= 70:
            print("Feedback: Good performance. Keep improving!")

        elif score >= 50:
            print("Feedback: Average performance. More practice is needed.")

        else:
            print("Feedback: Focus on improving this area.")

    print("\n===================================")


generate_category_feedback(category_scores)
# DAY 13 - TASK 12: Overall Category Report

def generate_category_report(category_scores):

    total = sum(category_scores.values())
    average = total / len(category_scores)

    strongest = max(category_scores, key=category_scores.get)
    weakest = min(category_scores, key=category_scores.get)

    print("\n===== SAIRA CATEGORY PERFORMANCE REPORT =====")

    print("Total Categories:", len(category_scores))
    print("Average Score:", round(average, 2))

    print("\nStrongest Area:", strongest)
    print("Weakest Area:", weakest)

    print("\nCategory Scores:")

    for category, score in category_scores.items():
        print(f"{category}: {score}/100")

    print("==============================================")


generate_category_report(category_scores)


# DAY 13 - TASK 13: Final Interview Recommendation

def generate_final_recommendation(score):

    print("\n===== SAIRA FINAL RECOMMENDATION =====")

    if score >= 85:
        print("Recommendation: Excellent!")
        print("You are performing very well. Continue practising.")

    elif score >= 70:
        print("Recommendation: Good!")
        print("Improve your weaker areas to reach excellence.")

    elif score >= 50:
        print("Recommendation: Keep Practising!")
        print("Revise fundamental concepts and practise technical interviews.")

    else:
        print("Recommendation: More Preparation Needed!")
        print("Strengthen your fundamentals before attempting advanced interviews.")

    print("======================================")


generate_final_recommendation(overall_score)
# DAY 13 - TASK 14: Final Interview Performance Score

answer_weight = 0.60
category_weight = 0.40

final_interview_score = (
    overall_score * answer_weight
    +
    combined_category_score * category_weight
)

final_performance_level = classify_answer_performance(
    final_interview_score
)

print("\n===== SAIRA FINAL INTERVIEW SCORE =====")

print("Answer Evaluation Score:", round(overall_score, 2))
print("Category Performance Score:", round(combined_category_score, 2))

print("Final Interview Score:", round(final_interview_score, 2), "/100")

print("Final Performance:", final_performance_level)

print("=======================================")


# DAY 13 - TASK 15: Complete Interview Performance Summary

def generate_complete_interview_summary():

    strongest = max(category_scores, key=category_scores.get)
    weakest = min(category_scores, key=category_scores.get)

    print("\n===== SAIRA COMPLETE INTERVIEW SUMMARY =====")

    print("Candidate:", candidate_name)

    print("Final Score:", round(final_interview_score, 2), "/100")

    print("Performance Level:", final_performance_level)

    print("\nStrongest Category:")
    print(strongest, "-", category_scores[strongest])

    print("\nWeakest Category:")
    print(weakest, "-", category_scores[weakest])

    print("\nFinal Feedback:")

    if final_performance_level == "Excellent":
        print("Outstanding performance! Keep maintaining your skills.")

    elif final_performance_level == "Good":
        print("Good performance! Continue improving your weaker areas.")

    elif final_performance_level == "Average":
        print("You have a basic understanding. More practice will improve your performance.")

    else:
        print("Focus on strengthening your fundamentals and practising regularly.")

    print("=============================================")


generate_complete_interview_summary()
# DAY 14 - TASK 1: Unified Evaluation Function

def calculate_unified_evaluation(evaluation_results, category_scores):

    # Calculate average answer score
    total_answer_score = sum(
        result["score"] for result in evaluation_results
    )

    average_answer_score = (
        total_answer_score / len(evaluation_results)
    )

    # Calculate average category score
    total_category_score = sum(category_scores.values())

    average_category_score = (
        total_category_score / len(category_scores)
    )

    # Calculate final interview score
    final_score = (
        average_answer_score * 0.60
        +
        average_category_score * 0.40
    )

    # Classify performance
    performance = classify_answer_performance(final_score)

    return {
        "answer_score": round(average_answer_score, 2),
        "category_score": round(average_category_score, 2),
        "final_score": round(final_score, 2),
        "performance": performance
    }


# Execute unified evaluation

unified_results = calculate_unified_evaluation(
    all_evaluation_results,
    category_scores
)


# DAY 14 - TASK 2: Generate Structured Evaluation Results

def create_structured_evaluation_report(
    candidate_name,
    evaluation_results,
    category_scores,
    unified_results
):

    report = {

        "candidate": {
            "name": candidate_name
        },

        "answer_evaluation": {

            "average_score": unified_results["answer_score"],

            "individual_results": [

                {
                    "question": result["question"],
                    "score": result["score"],
                    "performance": result["performance"],
                    "missing_concepts": result["missing_keywords"]
                }

                for result in evaluation_results
            ]
        },

        "category_evaluation": {

            "average_score": unified_results["category_score"],

            "categories": category_scores
        },

        "final_evaluation": {

            "final_score": unified_results["final_score"],

            "performance_level": unified_results["performance"]
        }
    }

    return report


# Generate structured report

structured_report = create_structured_evaluation_report(
    candidate_name,
    all_evaluation_results,
    category_scores,
    unified_results
)


# Display structured report

print("\n===== SAIRA STRUCTURED EVALUATION REPORT =====")

print("Candidate:", structured_report["candidate"]["name"])

print("\nAnswer Evaluation:")
print(structured_report["answer_evaluation"])

print("\nCategory Evaluation:")
print(structured_report["category_evaluation"])

print("\nFinal Evaluation:")
print(structured_report["final_evaluation"])

print("\n==============================================")
# DAY 14 - TASK 3: Validate Structured Evaluation Report

def validate_structured_report(report):

    required_sections = [
        "candidate",
        "answer_evaluation",
        "category_evaluation",
        "final_evaluation"
    ]

    for section in required_sections:

        if section not in report:
            return False

    if not report["candidate"].get("name"):
        return False

    if not isinstance(
        report["answer_evaluation"].get("individual_results"), list
    ):
        return False

    if not isinstance(
        report["category_evaluation"].get("categories"), dict
    ):
        return False

    if not isinstance(
        report["final_evaluation"].get("final_score"), (int, float)
    ):
        return False

    if not 0 <= report["final_evaluation"]["final_score"] <= 100:
        return False

    if not report["final_evaluation"].get("performance_level"):
        return False

    return True


# Validate the generated report

report_status = validate_structured_report(structured_report)

print("\n===== SAIRA REPORT VALIDATION =====")

if report_status:
    print("Structured report is valid.")
else:
    print("Structured report is invalid.")

print("===================================")


# DAY 14 - TASK 4: Save Structured Report as JSON

import json

if report_status:

    with open("structured_interview_report.json", "w") as file:

        json.dump(structured_report, file, indent=4)

    print("\nStructured report saved successfully.")

    # Read the saved report

    with open("structured_interview_report.json", "r") as file:

        saved_report = json.load(file)

    print("\n===== SAVED REPORT VERIFICATION =====")

    print("Candidate:", saved_report["candidate"]["name"])

    print(
        "Final Score:",
        saved_report["final_evaluation"]["final_score"]
    )

    print(
        "Performance:",
        saved_report["final_evaluation"]["performance_level"]
    )

    print("=====================================")

else:

    print("Report was not saved because validation failed.")
    # DAY 14 - TASK 5: Handle Invalid Evaluation Reports

def check_report_errors(report):

    errors = []

    if not isinstance(report, dict):
        return ["Report must be a dictionary."]

    required_sections = [
        "candidate",
        "answer_evaluation",
        "category_evaluation",
        "final_evaluation"
    ]

    for section in required_sections:

        if section not in report:
            errors.append(f"Missing section: {section}")

    if errors:
        return errors

    if not isinstance(report["candidate"], dict):
        errors.append("Candidate information must be a dictionary.")

    elif not report["candidate"].get("name"):
        errors.append("Candidate name is missing.")

    answer_results = report["answer_evaluation"].get("individual_results")

    if not isinstance(answer_results, list):
        errors.append("Individual results must be a list.")

    category_data = report["category_evaluation"].get("categories")

    if not isinstance(category_data, dict):
        errors.append("Category information must be a dictionary.")

    final_score = report["final_evaluation"].get("final_score")

    if (
        isinstance(final_score, bool)
        or not isinstance(final_score, (int, float))
    ):
        errors.append("Final score must be a number.")

    elif not 0 <= final_score <= 100:
        errors.append("Final score must be between 0 and 100.")

    if not report["final_evaluation"].get("performance_level"):
        errors.append("Performance level is missing.")

    return errors


print("\n===== SAIRA ERROR VALIDATION =====")

report_errors = check_report_errors(structured_report)

if not report_errors:
    print("No errors found. Report is valid.")

else:
    for error in report_errors:
        print("-", error)

print("=================================")


# DAY 14 - TASK 6: Maintain Interview Report History

import os

history_file = "structured_interview_history.json"

# Load existing interview history

if os.path.exists(history_file):

    with open(history_file, "r") as file:
        interview_history = json.load(file)

else:

    interview_history = []


# Add the current report

interview_history.append(structured_report)


# Save updated history

with open(history_file, "w") as file:

    json.dump(interview_history, file, indent=4)


print("\n===== SAIRA INTERVIEW HISTORY =====")

print("Total Stored Interviews:", len(interview_history))

for index, report in enumerate(interview_history, start=1):

    print("\nInterview:", index)

    print("Candidate:", report["candidate"]["name"])

    print("Score:", report["final_evaluation"]["final_score"])

    print("Performance:", report["final_evaluation"]["performance_level"])

print("===================================")
# DAY 14 - TASK 7: Interview History Statistics

def generate_history_statistics(interview_history):

    print("\n===== SAIRA INTERVIEW HISTORY STATISTICS =====")

    if not interview_history:
        print("No interview records available.")
        return

    scores = [
        report["final_evaluation"]["final_score"]
        for report in interview_history
    ]

    total_interviews = len(scores)

    average_score = sum(scores) / total_interviews

    highest_score = max(scores)

    lowest_score = min(scores)

    latest_score = scores[-1]

    print("Total Interviews:", total_interviews)

    print("Average Score:", round(average_score, 2))

    print("Highest Score:", highest_score)

    print("Lowest Score:", lowest_score)

    print("Latest Interview Score:", latest_score)

    print("===============================================")


generate_history_statistics(interview_history)


# DAY 14 - TASK 8: Display Previous Interview Details

def display_previous_interview(interview_history, interview_number):

    if not interview_history:
        print("No interview records available.")
        return

    if not isinstance(interview_number, int) or isinstance(interview_number, bool):
        print("Invalid interview number.")
        return

    if interview_number < 1 or interview_number > len(interview_history):
        print("Interview record not found.")
        return

    report = interview_history[interview_number - 1]

    print("\n===== SAIRA PREVIOUS INTERVIEW DETAILS =====")

    print("Interview Number:", interview_number)

    print("Candidate:", report["candidate"]["name"])

    print(
        "Final Score:",
        report["final_evaluation"]["final_score"]
    )

    print(
        "Performance:",
        report["final_evaluation"]["performance_level"]
    )

    print("\nIndividual Answer Results:")

    for result in report["answer_evaluation"]["individual_results"]:

        print("\nQuestion:", result["question"])

        print("Score:", result["score"])

        print("Performance:", result["performance"])

        print("Missing Concepts:", result["missing_concepts"])

    print("\nCategory Scores:")

    for category, score in report["category_evaluation"]["categories"].items():

        print(category, ":", score)

    print("============================================")


# Display the latest interview

display_previous_interview(
    interview_history,
    len(interview_history)
)
# DAY 14 - TASK 9: Search Interview History by Candidate Name

def search_interviews_by_candidate(interview_history, candidate_name):

    print("\n===== SAIRA CANDIDATE SEARCH =====")

    found_records = []

    for report in interview_history:

        stored_name = report["candidate"]["name"]

        if stored_name.lower() == candidate_name.lower():

            found_records.append(report)

    if found_records:

        print("Matching interviews found:", len(found_records))

        for index, report in enumerate(found_records, start=1):

            print("\nInterview:", index)

            print("Candidate:", report["candidate"]["name"])

            print("Score:", report["final_evaluation"]["final_score"])

            print("Performance:", report["final_evaluation"]["performance_level"])

    else:

        print("No interviews found for this candidate.")

    print("================================")


# Search for Alex

search_interviews_by_candidate(
    interview_history,
    "Alex"
)


# DAY 14 - TASK 10: Filter Interviews by Performance Level

def filter_interviews_by_performance(interview_history, performance_level):

    print("\n===== SAIRA PERFORMANCE FILTER =====")

    valid_levels = [
        "Excellent",
        "Good",
        "Average",
        "Needs Improvement"
    ]

    if performance_level not in valid_levels:

        print("Invalid performance level.")

        return

    filtered_records = [

        report for report in interview_history

        if report["final_evaluation"]["performance_level"]
        == performance_level
    ]

    if filtered_records:

        print("Matching Interviews:", len(filtered_records))

        for index, report in enumerate(filtered_records, start=1):

            print("\nInterview:", index)

            print("Candidate:", report["candidate"]["name"])

            print("Score:", report["final_evaluation"]["final_score"])

            print("Performance:", report["final_evaluation"]["performance_level"])

    else:

        print("No interviews found for this performance level.")

    print("====================================")


# Filter Average performance interviews

filter_interviews_by_performance(
    interview_history,
    "Average"
)
# DAY 14 - TASK 11: Sort Interview History by Score

def sort_interview_history(interview_history, descending=True):

    print("\n===== SAIRA SORTED INTERVIEW HISTORY =====")

    sorted_history = sorted(
        interview_history,
        key=lambda report: report["final_evaluation"]["final_score"],
        reverse=descending
    )

    for index, report in enumerate(sorted_history, start=1):

        print("\nInterview:", index)

        print("Candidate:", report["candidate"]["name"])

        print("Score:", report["final_evaluation"]["final_score"])

        print("Performance:", report["final_evaluation"]["performance_level"])

    print("==========================================")


# Sort from highest to lowest

sort_interview_history(interview_history, descending=True)


# DAY 14 - TASK 12: Identify Candidate Performance Progress

def analyze_candidate_progress(interview_history):

    print("\n===== SAIRA PERFORMANCE PROGRESS =====")

    if len(interview_history) < 2:

        print("At least two interviews are required to analyse progress.")

        return

    previous_score = interview_history[-2]["final_evaluation"]["final_score"]

    latest_score = interview_history[-1]["final_evaluation"]["final_score"]

    score_difference = latest_score - previous_score

    print("Previous Interview Score:", previous_score)

    print("Latest Interview Score:", latest_score)

    print("Score Difference:", round(score_difference, 2))

    if score_difference > 0:

        print("Progress: Improved!")

    elif score_difference < 0:

        print("Progress: Performance Declined.")

    else:

        print("Progress: Performance Maintained.")

    print("=======================================")


analyze_candidate_progress(interview_history)
# DAY 14 - TASK 13: Overall Interview History Report

def generate_overall_history_report(interview_history):

    print("\n===== SAIRA OVERALL INTERVIEW HISTORY REPORT =====")

    if not interview_history:
        print("No interview records available.")
        return

    total_interviews = len(interview_history)

    scores = [
        report["final_evaluation"]["final_score"]
        for report in interview_history
    ]

    average_score = sum(scores) / total_interviews

    highest_score = max(scores)

    lowest_score = min(scores)

    print("Total Interviews:", total_interviews)

    print("Average Score:", round(average_score, 2))

    print("Highest Score:", highest_score)

    print("Lowest Score:", lowest_score)

    print("Overall Performance:",
          classify_answer_performance(average_score))

    print("=================================================")


generate_overall_history_report(interview_history)
# DAY 14 - TASK 14: Validate Interview History

def validate_interview_history(interview_history):

    print("\n===== SAIRA INTERVIEW HISTORY VALIDATION =====")

    if not isinstance(interview_history, list):

        print("Invalid interview history format.")
        return

    valid_records = 0
    invalid_records = 0

    for index, report in enumerate(interview_history, start=1):

        required_sections = [
            "candidate",
            "answer_evaluation",
            "category_evaluation",
            "final_evaluation"
        ]

        if not isinstance(report, dict):

            print(f"Interview {index}: Invalid record.")
            invalid_records += 1
            continue

        if not all(section in report for section in required_sections):

            print(f"Interview {index}: Missing required sections.")
            invalid_records += 1
            continue

        final_evaluation = report["final_evaluation"]

        if not isinstance(final_evaluation, dict):

            print(f"Interview {index}: Invalid final evaluation.")
            invalid_records += 1
            continue

        score = final_evaluation.get("final_score")

        if not isinstance(score, (int, float)) or isinstance(score, bool) or not 0 <= score <= 100:

            print(f"Interview {index}: Invalid score.")
            invalid_records += 1
            continue

        valid_records += 1

    print("Valid Records:", valid_records)
    print("Invalid Records:", invalid_records)

    print("===============================================")


validate_interview_history(interview_history)
# =====================================================
# DAY 14 - TASK 15: PREVENT DUPLICATE INTERVIEW RECORDS
# =====================================================

def remove_duplicate_interviews(interview_history):

    print("\n===== SAIRA DUPLICATE RECORD CHECK =====")

    original_count = len(interview_history)

    unique_history = []

    for report in interview_history:

        if report not in unique_history:

            unique_history.append(report)

    removed_count = original_count - len(unique_history)

    interview_history.clear()
    interview_history.extend(unique_history)

    with open("structured_interview_history.json", "w") as file:

        json.dump(interview_history, file, indent=4)

    print("Original Records:", original_count)
    print("Duplicate Records Removed:", removed_count)
    print("Unique Records Remaining:", len(interview_history))

    print("=======================================")


remove_duplicate_interviews(interview_history)


# =====================================================
# DAY 14 - TASK 16: FINAL INTEGRATION CHECK
# =====================================================

def run_day14_final_check():

    print("\n========== SAIRA DAY 14 FINAL CHECK ==========")

    print("\n1. Checking interview history...")

    validate_interview_history(interview_history)

    print("\n2. Generating history statistics...")

    generate_history_statistics(interview_history)

    print("\n3. Generating overall history report...")

    generate_overall_history_report(interview_history)

    print("\n4. Checking structured evaluation report...")

    if validate_structured_report(structured_report):

        print("Structured evaluation report: VALID")

    else:

        print("Structured evaluation report: INVALID")

    print("\n========== DAY 14 COMPLETED ==========")


run_day14_final_check()