class Dog:
    def __init__(self, name, height):
        self.name = name
        self.height = height

    def bark(self):
        print(f"{self.name} goes woof!")
    def jump(self):
        print(f" {self.name} jumps {self.height*2} cm high! ")

davids_dog=Dog("Rex",50)
print(f"His dog’s name is {davids_dog.name} and his height is {davids_dog.height}")
davids_dog.bark()
davids_dog.jump()
sarahs_dog=Dog("Teacup",20)
print(f"His dog’s name is {sarahs_dog.name} and his height is {sarahs_dog.height}")
sarahs_dog.bark()
sarahs_dog.jump()
def bigger(dog1, dog2):

    if dog1.height > dog2.height:
        print(f"The bigger dog is {dog1.name}.")
    elif dog1.height < dog2.height:
        print(f"The bigger dog is {dog2.name}.")
    else:
        print(f"{dog1.name} and {dog2.name} are the same height.")


bigger(davids_dog,sarahs_dog)