class Pagination:
    def __init__(self, items=None, page_size=10):
        self.items = items if items is not None else []
        self.page_size = page_size
        self.current_page = 0
        self.total_pages = (len(self.items) + self.page_size - 1) // self.page_size
    def get_visible_items(self):
        current_idx = self.current_page * self.page_size
        end_index = current_idx + self.page_size
        return self.items[current_idx:end_index]
    def go_to_page(self, page_num):
        if 1 <= page_num <= self.total_pages:
            self.current_page = page_num - 1
        else:
            print("Invalid page number.")
    def first_page(self):
        self.current_page = 0
    def last_page(self):
        self.current_page = self.total_pages - 1
    def next_page(self):
        if self.current_page < self.total_pages - 1:
            self.current_page += 1
        else:
            print("Already on the last page.")
    def previous_page(self):
        if self.current_page > 0:
            self.current_page -= 1
        else:
            print("Already on the first page.")
    def display_current_page(self):
        print(f"Page {self.current_page + 1}/{self.total_pages}: {self.get_visible_items()}")
alphabetList = list("abcdefghijklmnopqrstuvwxyz")
p = Pagination(alphabetList, 4)

print(p.get_visible_items())
# ['a', 'b', 'c', 'd']

p.next_page()
print(p.get_visible_items())
# ['e', 'f', 'g', 'h']

p.last_page()
print(p.get_visible_items())
# ['y', 'z']

p.go_to_page(7)
print(p.current_page + 1)
# 7

p.go_to_page(0)
print(p.current_page + 1)
# Invalid page number.