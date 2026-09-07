my_fav_numbers = {14, 9, 3, 200, 1}

my_fav_numbers.add(12)
my_fav_numbers.add(15)

print(f"Mes nombres préférés :{ my_fav_numbers}")

dernier_nombre = 0
for x in my_fav_numbers:
    dernier_nombre = x

my_fav_numbers.remove(dernier_nombre)

print(f"Après suppression :{ my_fav_numbers}")

friend_fav_numbers = {15, 7, 8, 20, 2}
print(f"Les nombres préférés de mon ami :{friend_fav_numbers}")

our_fav_numbers = my_fav_numbers.union(friend_fav_numbers)

print(f"Nos nombres préférés :{our_fav_numbers}")