class Circle:
    def __init__(self, radius=1.0):
        self.radius = radius

    def perimeter(self):
        return (self.radius * 2) * 3.14

    def area(self):
        return (self.radius * self.radius) * 3.14

    def definition(self):
        print("A circle is a geometrical shape in which all points are at the same distance from the center.")
circle = Circle(5)

print("perimeter:",circle.perimeter())
print("area:",circle.area())
circle.definition()