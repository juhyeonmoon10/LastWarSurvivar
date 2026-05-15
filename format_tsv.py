import os

with open('data_to_paste.tsv', 'r', encoding='utf-8') as f:
    lines = f.readlines()

output = ""
for line in lines:
    output += line

with open('ready_to_paste.txt', 'w', encoding='utf-8') as f:
    f.write(output)
