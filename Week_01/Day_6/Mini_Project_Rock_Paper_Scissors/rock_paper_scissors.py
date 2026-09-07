
from game import Game

class RockPaperScissors:
    def __init__(self):
        self.choices = ["rock", "paper", "scissors"]

    def get_user_menu_choice(self):
         print("Select an option:")
         print("g. Play a new game")
         print("x. Show scores and exit")       
         choice = input("Enter your choice (g/x): ") 
         return choice
    def print_results(self,results):
        print("\n--- Game Results ---")
        w=0
        i=0
        l=0
        for x in results:
            if x == "It's a tie!":
                i += 1
            elif x == "You win!":
                w += 1
               
            else:
                l += 1
        return {"win": w, "loss": l, "draw": i}
    def main(self): 
        game = Game()
        results = []
        rps = RockPaperScissors()
        choice = ""
        while choice != "q" and choice != "x":
            choice = rps.get_user_menu_choice()
            if choice == "g":
                result = game.play()
                results.append(result)
                
            elif choice == "x":
                scores = rps.print_results(results)
                print(f"Scores: Wins: {scores['win']}, Losses: {scores['loss']}, Draws: {scores['draw']}")
                print("Thanks for playing!")
                break

main_game = RockPaperScissors()
main_game.main()


   
