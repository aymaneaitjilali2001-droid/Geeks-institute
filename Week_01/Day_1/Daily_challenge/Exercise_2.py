word="ppoeemm"
word1=word[0]
w=word[0]
for x in word:
     if x!=w :
      word1+=x
      w=x

print(f"The word without duplicates is: {word1}")