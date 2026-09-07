word = input("Enter a word: ")

letters = {}

for index, letter in enumerate(word):
    found = False

    for key in letters:
        if key == letter:
            found = True
            break

    if  found==False:
        letters[letter] = []

    letters[letter].append(index)

print(letters)