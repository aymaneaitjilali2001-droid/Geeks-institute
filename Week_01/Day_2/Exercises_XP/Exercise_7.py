import random


def get_random_temp(season):
    if season == "winter":
        return random.randint(-10, 16)
    elif season == "spring":
        return random.randint(10, 25)
    elif season == "summer":
        return random.randint(20, 40)
    elif season == "autumn":
        return random.randint(10, 25)


def main():
    month = int(input("Enter the current month (1 to 12): "))

    if 3 <= month <= 5:
        season = "spring"
    elif 6 <= month <= 8:
        season = "summer"
    elif 9 <= month <= 11:
        season = "autumn"
    elif month == 12 or 1 <= month <= 2:
        season = "winter"
    else:
        print("Invalid month.")
        return

    temperature = get_random_temp(season)

    print(f"The current season is {season}.")
    print(f"The temperature right now is {temperature} degrees Celsius.")

    if temperature < 0:
        print("Brrr, that's freezing! Wear some extra layers today.")
    elif 0 <= temperature <= 16:
        print("Quite chilly! Don't forget your coat.")
    elif 16 < temperature <= 23:
        print("The weather is nice and comfortable.")
    elif 24 <= temperature <= 32:
        print("It's warm outside. Enjoy the weather!")
    elif 32 < temperature <= 40:
        print("It's very hot! Stay hydrated and keep cool.")


main()