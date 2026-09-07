import random

class MyList:
    def __init__(self,letters):
        self.letters=letters
    def reverse(self):
        result=[]
        for x in range(len(self.letters) - 1, -1, -1):
            result.append(self.letters[x])
        return result
    def sorted_letters(self):
        return sorted(self.letters)
    def generates_second_list(self):
        result=[]
        for _ in range(len(self.letters)):
           result.append(random.randint(1, 100))
        return result

my_list = MyList(["d", "a", "c", "b"])

print("Original list:", my_list.letters)
print("Reversed list:", my_list.reverse())
print("Sorted list:", my_list.sorted_letters())
print("Random list:", my_list.generates_second_list())