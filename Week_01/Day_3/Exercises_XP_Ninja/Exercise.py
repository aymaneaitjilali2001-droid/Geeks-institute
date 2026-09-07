class Phone:
    def __init__(self, phone_number):
        self.phone_number = phone_number
        self.call_history = []
        self.messages = []

    def call(self, other_phone):
        message = f"{self.phone_number} called {other_phone.phone_number}"
        print(message)
        self.call_history.append(message)

    def show_call_history(self):
        print("Call history:")
        for call in self.call_history:
            print(f"- {call}")

    def send_message(self, phone, content):
      message = {
        "to": phone.phone_number,
        "from": self.phone_number,
        "content": content
      }

      self.messages.append(message)
      phone.messages.append(message)
       

    def show_outgoing_messages(self):
        print("Outgoing messages:")
        for message in self.messages:
            if message["from"] == self.phone_number:
                print(f"To: {message['to']} - {message['content']}")

    def show_incoming_messages(self):
        print("Incoming messages:")
        for message in self.messages:
            if message["to"] == self.phone_number:
                print(f"From: {message['from']} - {message['content']}")

    def show_messages_from(self, phone):
        print(f"Messages from {phone.phone_number}:")
        for message in self.messages:
            if message["from"] == phone.phone_number:
                print(f"- {message['content']}")


phone1 = Phone("0611111111")
phone2 = Phone("0622222222")

phone1.send_message(phone2, "Hello!")
phone1.send_message(phone2, "How are you?")
phone1.send_message(phone2, "Hello phone2!")

phone1.show_outgoing_messages()
phone2.show_incoming_messages()
phone2.show_messages_from(phone1)

