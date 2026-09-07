import random
class Game:
    def __init__(self):
        self.choices = ["rock", "paper", "scissors"]
    def get_user_item(self):
        while True:
            user_choice = input("select (r)ock, (p)aper, (s)cissors): ").lower()
            if user_choice == "r":
                return "rock"
            elif user_choice == "p":
                return "paper"
            elif user_choice == "s":
                return "scissors"
            if user_choice in self.choices:
                return user_choice
            else:
                print("Invalid choice. Please try again.")
    def get_computer_item(self):
        return random.choice(self.choices)
    def get_game_result(self, user_item, computer_item):
        if user_item == computer_item:
            return "It's a tie!"
        elif (user_item == "rock" and computer_item == "scissors") or \
             (user_item == "paper" and computer_item == "rock") or \
             (user_item == "scissors" and computer_item == "paper"):
            return "You win!"
        else:
            return "You lose!"
    def play(self):
        user_item = self.get_user_item()
        computer_item = self.get_computer_item()
        print(f"You selected: {user_item}")
        print(f"The computer selected: {computer_item}")
        result = self.get_game_result(user_item, computer_item)
        print(result)
        return result
    