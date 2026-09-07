class Zoo:
    def __init__(self,zoo_name):
        self.name=zoo_name
        self.animals=[]
    def add_animal(self,new_animal):
        self.animals.append(new_animal)
    def get_animals(self):
        for index, animal in enumerate(self.animals):
            print(f"{index+1}. {animal}")
    def sell_animal(self,animal_sold):
        if animal_sold in self.animals:
            self.animals.pop(animal_sold)
            print(f"this animele {animal_sold} remove")
        else:print(f"this animele {animal_sold} is not exated")

    def sort_animals(self):
        animals = sorted(self.animals)
    
        result = {}
    
        for animal in animals:
            first_letter = animal[0]
            found = False
            
            for key in result:
                    if key == first_letter:
                        found = True
                        break
            
            if  found==False:
                    result[first_letter] = []

            result[first_letter].append(animal)
    
        return result
    def get_groups(self):
         result=self.sort_animals()
         for items,value in result.items():
              print(f"{items}:{value}")

new_york_zoo = Zoo("New York Zoo")
new_york_zoo.add_animal("Giraffe")
new_york_zoo.add_animal("Lion")
new_york_zoo.add_animal("Cat")
new_york_zoo.add_animal("Dog")
new_york_zoo.add_animal("Camel")
new_york_zoo.get_animals()

new_york_zoo.sort_animals()

new_york_zoo.get_groups()
         
     


