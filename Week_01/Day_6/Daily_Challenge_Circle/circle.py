import turtle

class Circle:
    def __init__(self, radius):
        self.radius = radius

    def area(self):
        return 3.14 * self.radius ** 2
    def __str__(self):
        return f"Circle with radius: {self.radius}"
    def __add__(self, other):
        if isinstance(other, Circle):
            return Circle(self.radius + other.radius)
        return NotImplemented
    def __gt__(self, other):
        if isinstance(other, Circle):
            return self.radius > other.radius
        return NotImplemented
    def __eq__(self, value):
        if isinstance(value, Circle):
            return self.radius == value.radius
        return NotImplemented
    def sort_circles(self, other):
        cercles = []
        if isinstance(other, Circle):
            if self>other:
                cercles.append(self.__str__())
                cercles.append(other.__str__())
            else:
                cercles.append(other.__str__())
                cercles.append(self.__str__())
        return cercles
    
def main():
         

         choice = ""

         while choice not in ["1", "2", "3"]:
           print("Select an option:")
           print("1. Enter radius of the circle")
           print("2. Enter diameter of the circle")
           print("3. Exit")

           choice = input("Enter your choice (1/2/3): ")
           if choice == "3":
                    break
         if choice == "3":
          return 

         choix = ""

         while choix not in ["1", "2", "3", "4", "5", "6"]:
           print("\nSelect an option:")
           print("1. Calculate area of the circle")
           print("2. Sum of two circles")
           print("3. Compare two circles")
           print("4. Sort two circles")
           print("5. for - Dessiner un cercle")
           print("6. Exit")

           choix = input("Enter your choice (1/2/3/4/5/6): ")
           if choix == "6":break
              
         if choice == "6":
                    return 
         if choix == "1":
           if choice == "1":
            radius = float(input("Enter radius: "))
            c1 = Circle(radius)
            print("Area:", c1.area())

           elif choice == "2":
            diameter = float(input("Enter diameter: "))
            c1 = Circle(diameter / 2)
            print("Area:", c1.area())
         elif choix == "2":
            if choice == "1":
                  radius1 = float(input("Enter the radius of the first circle: "))
                  radius2 = float(input("Enter the radius of the second circle: "))

                  c1 = Circle(radius1)
                  c2 = Circle(radius2)
                  print(f"{c1+c2}")
            else:
              diameter1 = float(input("Enter the diameter of the first circle: "))
              diameter2 = float(input("Enter the diameter of the second circle: "))

              c1 = Circle(diameter1 / 2)
              c2 = Circle(diameter2 / 2)
              c3 = c1 + c2

              print(f"First circle: {c1}")
              print(f"Second circle: {c2}")
              print(f"Sum of the two circles: {c3}")
         elif choix == "3":
                      if choice == "1":
                          radius1 = float(input("Enter the radius of the first circle: "))
                          radius2 = float(input("Enter the radius of the second circle: "))
                          
                          c1 = Circle(radius1)
                          c2 = Circle(radius2)
                          if c1>c2:
                              print(f"{c1} is greater than {c2}")
                              
                          elif c1==c2:
                              print(f"{c1} is equal to {c2}")
                              
                          else:
                              print(f"{c1} is smaller than {c2}")
                      else:
                          diameter1 = float(input("Enter the radius of the first circle: "))
                          diameter2 = float(input("Enter the radius of the second circle: "))
                          c1 = Circle(diameter1 / 2)
                          c2 = Circle(diameter2 / 2)
                          if c1 > c2:
                           print(f"{c1} is greater than {c2}")
                          elif c1 == c2:
                           print(f"{c1} is equal to {c2}")
                          else:
                           print(f"{c1} is smaller than {c2}")
                          
         elif choix == "4":
                      if choice == "1":
                          radius1 = float(input("Enter the radius of the first circle: "))
                          radius2 = float(input("Enter the radius of the second circle: "))
                          c1 = Circle(radius1)
                          c2 = Circle(radius2)
                      else:
                          diameter1 = float(input("Enter the diameter of the first circle: "))
                          diameter2 = float(input("Enter the diameter of the second circle: "))
                          c1 = Circle(diameter1 / 2)
                          c2 = Circle(diameter2 / 2)
                      print(f"First circle: {c1}")
                      print(f"Second circle: {c2}")
                      print(f"Sorted result: {c1.sort_circles(c2)}")
         elif choix == "5":
          if choice == "1":
            
            radius = float(input("Enter radius: "))
            t = turtle.Turtle()
            c1 = Circle(radius)
            t.circle(c1.radius)

         elif choice == "2":
            diameter = float(input("Enter diameter: "))
            t = turtle.Turtle()
            c1 = Circle(diameter / 2)
            t.circle(c1.radius)

main()
                 
                
               
             
             
                
                
            
            
            

