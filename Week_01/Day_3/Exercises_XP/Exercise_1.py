class Cat:
    def __init__(self, cat_name, cat_age):
        self.name = cat_name
        self.age = cat_age


def oldest_cat(*arg):
    h=0
 
    for x in arg:
        if x.age>h:
            c=x
            h=x.age
    return c




Cat1=Cat("catia",3)
Cat2=Cat("catwa",2)
Cat3=Cat("cati",6)
print(f"The oldest cat is {oldest_cat(Cat1,Cat2,Cat3).name}, and is {oldest_cat(Cat1,Cat2,Cat3).age} years old.")