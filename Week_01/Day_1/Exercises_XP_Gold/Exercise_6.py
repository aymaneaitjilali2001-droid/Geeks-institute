import random
a=0
c=0
b=0
while a!=1:
    numbre=int(input("entre a number from 1 to 9 :"))
    x=int(random.randint(1, 9))
    if numbre==x :
     c+=1
     print("Winner")
    else :
       b+=1
       print("Better luck next time")
    a = int(input("Enter 1 to quit, or another number to continue: "))
print(f"You are the winner: {c}! Better luck next time, {b}!")