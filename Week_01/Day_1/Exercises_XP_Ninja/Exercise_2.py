i=0
last_sentence=""
while i!=1 :
    Longest_sentence = input("Enter the longest sentence: ").lower()
    for x in Longest_sentence:
     if x=="a":
      print("The sentence contains the letter 'a'.")
      i=1 
      break
     
    if len(Longest_sentence)==len(last_sentence):
    
       last_sentence=Longest_sentence
       print("Congratulations! You have entered a new longest sentence.")
    else:last_sentence=Longest_sentence
    i = int(input("If you want to quit, type 1, otherwise type another number: "))    
