brand = {
    "name": "Zara",
    "creation_date": 1975,
    "creator_name": ["Amancio", "Ortega", "Gaona"],
    "type_of_clothes": ["men", "women", "children", "home"],
    "international_competitors": ["Gap", "H&M", "Benetton"],
    "number_stores": 7000,
    "major_color": {
        "France": "blue",
        "Spain": "red",
        "US": ["pink", "green"]
    }
}
brand["number_stores"]=2
print(f"Zara's clients are {brand['type_of_clothes']}.")
brand["country_creation"]="Spain"

for itms,value in brand.items():
    if itms=="international_competitors":
        value.append("Desigual")


brand.pop("creation_date")
print(f"The last international competitor is {brand['international_competitors'][-1]}")

print(f"The major colors in the US are {brand['major_color']['US']}")

print(f"The number of key-value pairs in the brand dictionary is {len(brand)}")


    
print(f"the keys of the dictionary {list(map(str, brand))}")
more_on_zara={"creation_date": 1975,"number_stores": 10000}
brand.update(more_on_zara)
print(f"Number of stores: {brand['number_stores']}")
print("The value of number_stores is changed to 1000 instead of 2.")