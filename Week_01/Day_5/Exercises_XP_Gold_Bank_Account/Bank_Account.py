class BankAccount:
    def __init__(self, username, password, balance, authenticated=False):
        self.username = username
        self.password = password
        self.balance = balance
        self.authenticated = authenticated

    def deposit(self, amount):
        if amount <= 0:
            raise ValueError("Le montant du dépôt doit être positif.")
        self.balance += amount
        print(f"Dépôt de {amount} effectué. Nouveau solde : {self.balance}")

    def withdraw(self, amount):
        if amount <= 0:
            raise ValueError("Le montant du retrait doit être positif.")
        if amount > self.balance:
            raise ValueError("Solde insuffisant.")
        self.balance -= amount
        print(f"Retrait de {amount} effectué. Nouveau solde : {self.balance}")

    def authenticate(self, username, password):
        if self.username == username and self.password == password:
            self.authenticated = True
            return True
        return False


class MinimumBalanceAccount(BankAccount):
    def __init__(self, username, password, balance, minimum_balance, authenticated=False):
        super().__init__(username, password, balance, authenticated)
        self.minimum_balance = minimum_balance

    def withdraw(self, amount):
        if amount <= 0:
            raise ValueError("Le montant du retrait doit être positif.")
        if self.balance - amount < self.minimum_balance:
            raise ValueError(f"Impossible de retirer : le solde ne peut pas descendre sous {self.minimum_balance}")
        super().withdraw(amount)


class ATM:
    def __init__(self, account_list, try_limit):

        if not isinstance(account_list, list) or not all(isinstance(x, (BankAccount, MinimumBalanceAccount)) for x in account_list):
            raise ValueError("account_list doit être une liste de BankAccount ou MinimumBalanceAccount")
        self.account_list = account_list  

        try:
            if try_limit <= 0:
                raise Exception("try_limit doit être un nombre positif")
            self.try_limit = try_limit
        except Exception:
            self.try_limit = 2

        self.current_tries = 0
        self.show_main_menu()

    def show_main_menu(self):
        while True:
            print("\n--- MENU PRINCIPAL ---")
            print("1. Log in")
            print("2. Exit")
            
            choice = input("Choisissez une option (1-2) : ")
            
            if choice == "1":
                username = input("Nom d'utilisateur : ")
                password = input("Mot de passe : ")
                self.log_in(username, password)
            elif choice == "2":
                print("Au revoir !")
                break
            else:
                print("Option invalide, veuillez rechoisir.")

    def log_in(self, username, password):
        for account in self.account_list:
            if account.authenticate(username, password):
                print(f"\nConnexion réussie ! Bienvenue {account.username}.")
                self.current_tries = 0  
                self.show_account_menu(account)
                return

        
        self.current_tries += 1
        print(f"Identifiants incorrects. Essai {self.current_tries}/{self.try_limit}")

        if self.current_tries >= self.try_limit:
            print("Nombre maximal de tentatives atteint. Fermeture du programme.")
            exit()

    def show_account_menu(self, account):
        while True:
            print(f"\n--- MENU COMPTE ({account.username}) ---")
            print(f"Solde actuel : {account.balance}")
            print("1. Déposer")
            print("2. Retirer")
            print("3. Déconnexion")
            
            choice = input("Choisissez une option (1-3) : ")

            if choice == "1":
                try:
                    amount = float(input("Montant à déposer : "))
                    account.deposit(amount)
                except ValueError as e:
                    print(f"Erreur : {e}")

            elif choice == "2":
                try:
                    amount = float(input("Montant à retirer : "))
                    account.withdraw(amount)
                except ValueError as e:
                    print(f"Erreur : {e}")

            elif choice == "3":
                print("Déconnexion réussie.")
                break
            else:
                print("Option invalide.")



   
acc1 = BankAccount("aymane", "aymane123", 500)
acc2 = MinimumBalanceAccount("saad", "saad123", 1000, minimum_balance=100)
atm = ATM([acc1, acc2], try_limit=3)