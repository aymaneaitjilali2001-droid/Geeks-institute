import random
number = int(input("Enter a number between 1 and 100: "))
def generate_random_number(number):
    random_number = random.randint(1, 100)
    if random_number==number:
        print("Success! The two numbers are the same.")
    else:
        print(f"Fail! The numbers are different: {number} and {random_number}.")

generate_random_number(number)