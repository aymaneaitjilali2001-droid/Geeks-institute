sandwich_orders = ["Tuna sandwich", "Pastrami sandwich", "Avocado sandwich", "Pastrami sandwich", "Egg sandwich", "Chicken sandwich", "Pastrami sandwich"]
x=0
while x< len(sandwich_orders):

    if "Pastrami sandwich"==sandwich_orders[x]:
        sandwich_orders.pop(x)
    x+=1

print(f"sandwich_orders:{sandwich_orders}")
finished_sandwiches=[]
x=0
while x< len(sandwich_orders):

   finished_sandwiches.append(sandwich_orders[x])
   print(f"I made your {sandwich_orders[x]}")
   x+=1


