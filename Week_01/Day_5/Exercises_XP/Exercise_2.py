my_list = [2, 3, 1, 2, "four", 42, 1, 5, 3, "imanumber"]
def calculate_sum(my_list):
    total = 0
    for item in my_list:
        try:
                total += item
        except:
            print(f"Warning: {item} is not a number and will be ignored.")
    return total

print(calculate_sum(my_list))