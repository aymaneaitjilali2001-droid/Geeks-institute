class TextAnalyzer:
    def __init__(self, text):
        self.text = text 
        if text == "" :
            raise ValueError("Text cannot be empty")
    def __str__(self):
        paragraph_decomposition=[]
        word = ""
        if self.text[-1] != "." and self.text != " " and self.text != "\nIt" and self.text != "\n":
            self.text += " "
        for x in self.text:
           if x!=" "and x!="." and x!="\nIt" and x!="\n" :
            word+=x
           else: 
            paragraph_decomposition.append(word)
            word=""
        return f"TextAnalyzer {self.text}with {len(paragraph_decomposition)} words"
    def __len__(self):
        word_count = 0
        for x in self.text:
            if x != " " and x != "." and x != "\nIt" and x != "\n":
                word_count += 1
        return word_count
    def word_count(self):
        paragraph_decomposition=[]
        word = ""
        for x in self.text:
           if x!=" "and x!="." and x!="\nIt" and x!="\n" :
            word+=x
           else: 
            paragraph_decomposition.append(word)
            word=""
        return len(paragraph_decomposition)
    def count_word(self, word):
     if word == "":
        raise ValueError("The word to search for cannot be empty")
     if self.text[-1] != "." and self.text != " " and self.text != "\nIt" and self.text != "\n":
        self.text += "."
     paragraph_decomposition = []
     w = ""
     for x in self.text:
        if x != " " and x != "." and x != "\nIt" and x != "\n":
            w += x
        else:
            paragraph_decomposition.append(w)
            w = ""
     return paragraph_decomposition.count(word) 
    
