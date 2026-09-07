

def display_board(board):
    for i, row in enumerate(board):
        print(" " + " | ".join(row))
        if i < 2:
            print("---+---+---")
def player_input(player, board):
    while True:
        row = int(input(f"Player {player}, enter row (0-2): "))
        col = int(input(f"Player {player}, enter column (0-2): "))

        if row < 0 or row > 2 or col < 0 or col > 2:
            print("Position invalide !")
            continue

        if board[row][col] != " ":
            print("Cette case est déjà prise ! Choisissez une autre case.")
            continue

        board[row][col] = player
        return row, col
def check_win(board, player):
    win = False
     
    for row in board:
        if row[0] == player and row[1] == player and row[2] == player:
            win = True

    # colonnes
    for col in range(3):
        if board[0][col] == player and board[1][col] == player and board[2][col] == player:
            win = True

    # diagonales
    if board[0][0] == player and board[1][1] == player and board[2][2] == player:
        win = True

    if board[0][2] == player and board[1][1] == player and board[2][0] == player:
        win = True

    return win

def board_full(board):
    for row in board:
        for cell in row:
            if cell == " ":
                return False

    return True
    
    
 

def play():
    board = [
        [" ", " ", " "],
        [" ", " ", " "],
        [" ", " ", " "]
    ]

    player = "X"

    while True:
        display_board(board)

        player_input(player, board)

        if check_win(board, player):
            display_board(board)
            print(f"Player {player} wins!")
            break
        
        if board_full(board):
            display_board(board)
            print("It's a draw!")
            break
        

        if player == "X":
           player = "O"
        else:
          player = "X"
        
play()