class Dog:
    def __init__(self,name,age,weight):
        self.name=name
        self.age=age
        self.weight=weight
    def bark(self):
        return f"{self.name} is barking"
    def run_speed(self):
        return (self.weight / self.age * 10)
   
    def fight(self, other_dog):
        if self.run_speed() * self.weight > other_dog.run_speed() * other_dog.weight:
            return print(f"{self.name} won the fight")
        elif self.run_speed() * self.weight < other_dog.run_speed() * other_dog.weight:
            return print(f"{other_dog.name} won the fight")
        else:
         print("It's a tie!")

dog1 = Dog("Buddy", 5, 20)
dog2 = Dog("Max", 3, 15)
dog3 = Dog("Charlie", 7, 25)

dog1.fight(dog2)
dog1.fight(dog3)
dog2.fight(dog3)
