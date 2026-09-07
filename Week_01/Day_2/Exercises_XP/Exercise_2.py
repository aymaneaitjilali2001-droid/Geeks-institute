family = {}

nombre_family = int(input("Enter the number of family members: ")) 
for x in range(nombre_family): 
    name = input("Enter the name: ") 
    age = int(input("Enter their age: "))

    family[name] = age

print(family)

def calculate_individual_payment(family):
   x=0
   total_cost=0
   for itms,value in family.items():
      if value >=3:
         x+=1
         total_cost+=value
   return x

def calculate_total_cost(family):
  
   total_cost=0
   for itms,value in family.items():
      if 3<= value <=12:
         
         total_cost+=10
      elif 12<value:
         total_cost+=15
    
   return total_cost
      
   
print(f"The family member must pay {calculate_individual_payment(family)}")
print(f"total cost {calculate_total_cost(family)}")