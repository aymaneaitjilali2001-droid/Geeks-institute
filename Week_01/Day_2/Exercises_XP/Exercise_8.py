data = [
    {
        "question": "What is Baby Yoda's real name?",
        "answer": "Grogu"
    },
    {
        "question": "Where did Obi-Wan take Luke after his birth?",
        "answer": "Tatooine"
    },
    {
        "question": "What year did the first Star Wars movie come out?",
        "answer": "1977"
    },
    {
        "question": "Who built C-3PO?",
        "answer": "Anakin Skywalker"
    },
    {
        "question": "Anakin Skywalker grew up to be who?",
        "answer": "Darth Vader"
    },
    {
        "question": "What species is Chewbacca?",
        "answer": "Wookiee"
    }
]


def asks_questions(data):
    correct = 0
    incorrect = 0
    wrong_answers = []

    for x in data:
        response = input(f"{x['question']} ")

        if response.lower() == x["answer"].lower():
            correct += 1
        else:
            incorrect += 1

            wrong_answers.append({
                "question": x["question"],
                "user_answer": response,
                "correct_answer": x["answer"]
            })

    return {
        "correct_number": correct,
        "incorrect_number": incorrect,
        "wrong_answers": wrong_answers
    }


def number_correct_incorrect(result):
    print(f"\nNumber of correct answers: {result['correct_number']}")
    print(f"Number of incorrect answers: {result['incorrect_number']}")


def display_wrong_answers(result):
    if result["wrong_answers"]:
        print("\nWrong answers:")

        for wrong in result["wrong_answers"]:
            print(f"\nQuestion: {wrong['question']}")
            print(f"Your answer: {wrong['user_answer']}")
            print(f"Correct answer: {wrong['correct_answer']}")


def main():
    while True:
        result = asks_questions(data)

        number_correct_incorrect(result)

        display_wrong_answers(result)

        if result["incorrect_number"] > 3:
            play_again = input("\nYou have more than 3 wrong answers. Would you like to play again? (yes/no): ")

            if play_again.lower() == "yes":
                print("\nLet's play again!\n")
            else:
                print("Thank you for playing!")
                break
        else:
            print("\nThank you for playing!")
            break


main()