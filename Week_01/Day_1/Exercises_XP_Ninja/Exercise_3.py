paragraph = """Learning to code can be challenging at first.
However, regular practice helps you improve your skills.
Every small project gives you more confidence and experience."""
numbre_cractaire=len(paragraph.strip())
numbre_sentence=0
paragraph_decomposition=[]
word=""
numbre_words_unique=0
if paragraph[-1] != "." and paragraph != " " and paragraph != "\nIt" and paragraph != "\n":
        paragraph += "."

for x in paragraph:
    if x==".":
        numbre_sentence+=1 



for x in paragraph:
  
    if x!=" "and x!="." and x!="\nIt" and x!="\n" :
       word+=x
    else: 
        paragraph_decomposition.append(word)
        word=""

for x in paragraph_decomposition:
    if x == "":
        paragraph_decomposition.remove(x)
      
for x in paragraph_decomposition:
    compteur = 0

    for a in paragraph_decomposition:
        if a == x:
            compteur += 1

    if compteur == 1:
        numbre_words_unique += 1

 



print(f"The number of characters is {numbre_cractaire}")
print(f"The number of sentences is {numbre_sentence}")
print(f"The number of words is {len(paragraph_decomposition)}")
print(f"The number of unique words is {numbre_words_unique}")