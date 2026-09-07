names = ['Samus', 'Cortana', 'V', 'Link', 'Mario', 'Cortana', 'Samus']
name = input("What's your name: ").lower().capitalize()
i=0
a=0
for x in names:
    if name==x:
        print(f" index  your name are {i}")
        a=1
        break
    i+=1

if a==0:
    print("our name not existed in the table ")
    
