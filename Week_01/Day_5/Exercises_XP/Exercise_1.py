class PrintList():

    def __init__(self, my_list):
        self.my_list = my_list

    def __repr__(self):
        return str(self.my_list)
 

print_list_instance = PrintList(["a", "b", "c"])
print(print_list_instance)


#The result of the print statement is ['a', 'b', 'c'] because the __repr__ method generates the string representation of the list my_list.