class Family:
    def __init__(self, members, last_name):
        self.members = members
        self.last_name = last_name

    def born(self, **kwargs):
        self.members.append(kwargs)
        print(f"Congratulations! {kwargs['name']} was born into the {self.last_name} family.")

    def is_18(self, name):
        for member in self.members:
            if member['name'] == name:
                if member['age'] > 18:
                    return True
                else:
                    return False
        return False

    def family_presentation(self):
        print(f"The {self.last_name} family consists of:")
        for member in self.members:
            print(f"{member['name']}, age {member['age']}")


class TheIncredibles(Family):
    def use_power(self, incredible_name):
        for member in self.members:
            if member['incredible_name'] == incredible_name:
                if member['age'] > 18:
                    print(member['power'])
                else:
                    print("This member is not old enough to use their power.")

    def incredible_presentation(self):
        print("Here is our powerful family")
        super().family_presentation()


theIncredibles = TheIncredibles(
    [
        {
            'name': 'Michael',
            'age': 35,
            'gender': 'Male',
            'is_child': False,
            'power': 'Fly',
            'incredible_name': 'MikeFly'
        },
        {
            'name': 'Sarah',
            'age': 32,
            'gender': 'Female',
            'is_child': False,
            'power': 'Super strength',
            'incredible_name': 'SuperSarah'
        }
    ],
    "Doe"
)




theIncredibles.incredible_presentation()
print("___________")
theIncredibles.born(
    name='Jill',
    age=8,
    gender='Female',
    is_child=True,
    power='Read minds',
    incredible_name='JillMindReader'
)
print("___________")
theIncredibles.incredible_presentation()