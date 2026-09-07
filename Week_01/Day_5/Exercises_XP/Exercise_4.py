from Day_4.Exercises_XP.Dogs import Dog

class PetDog(Dog):
    def __init__(self, name, age, weight, trained=False):
        super().__init__(name, age, weight)
        self.trained = trained
    def train(self):
        bark = self.bark()
        print(bark)
        self.trained = True
    def play(self, *args):
        dog_names = [self.name]
        for dog in args:
            dog_names.append(dog.name)
        print(f"{dog_names} all play together")
    def do_a_trick(self):
        if self.trained:
            tricks = [
                f"{self.name} does a barrel roll",
                f"{self.name} stands on his back legs",
                f"{self.name} shakes your hand",
                f"{self.name} plays dead"
            ]
            import random
            trick = random.choice(tricks)
            print(trick)
        else:
            print(f"{self.name} is not trained yet.")

dog1 = PetDog("Buddy", 5, 20)
dog2 = PetDog("Max", 3, 15)

dog1.train()
dog1.play(dog2)
dog1.do_a_trick()