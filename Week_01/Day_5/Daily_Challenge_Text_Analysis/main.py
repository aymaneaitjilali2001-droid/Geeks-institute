from text_analyzer import TextAnalyzer

text = "Python is fun and Python is powerful"

analyzer = TextAnalyzer(text)

print(analyzer)
print(len(analyzer))
print(analyzer.word_count())
print(analyzer.count_word("is"))
print(analyzer.count_word("Python"))
print(analyzer.count_word("Java"))
print(analyzer.count_word("fun"))
print(analyzer.count_word("powerful"))
#analyzer_empty = TextAnalyzer("")
#print(analyzer.count_word(""))
