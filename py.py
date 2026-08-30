print("$ python3 coin.py")
ch = int(input("Enter change amount: "))
my = [100, 50, 20, 10, 5, 2, 1]
for ip in my:
    n = ch // ip
    if n > 0:
        print(f"{ip}: {n}")
        ch = ch - (ip * n)
print("Approved By GPT :D")