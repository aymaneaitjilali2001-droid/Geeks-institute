basket = ["Banana", "Apples", "Oranges", "Blueberries"]
basket.remove("Banana")
basket.remove("Blueberries")
basket.append("Kiwi")
basket.append("Apples")
courant=0
for x in basket:
    print(f"{x}")
    if x=="Apples":
        courant+=1
print(f"The number of apples in the basket is: {courant}")
print(f"The contents of the basket are: {basket}")



basket.clear()

print(f"The contents of the basket after removal are: {basket}")