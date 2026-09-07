print("Give me three numbers.")

a = float(input("Give me the first number: "))
b = float(input("Give me the second number: "))
c = float(input("Give me the third number: "))
x=a 
if x<b and x<c:
    if c<=b :
        x=b
    elif b<=c:
        x=c
    

print(f"The greatest number is:{x}")