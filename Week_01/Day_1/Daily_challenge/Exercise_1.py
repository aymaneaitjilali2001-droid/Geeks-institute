number = int(input("Enter a number: "))
length = int(input("Enter the desired length: "))

list_multiples=[]
i=1
for x in range(0,length):
    list_multiples.append(number*i)
    i+=1

print(f"list_multiples {list_multiples}")