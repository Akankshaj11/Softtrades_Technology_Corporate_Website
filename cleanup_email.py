#!/usr/bin/env python
"""Clean up the contact_api.py file by removing commented code"""

with open('server/contact_api.py', 'r', encoding='utf-8') as f:
    lines = f.readlines()

# Find and remove the problematic section (lines 254-302)
output = []
remove_until_line = 302

for i, line in enumerate(lines, 1):
    # Skip lines 254-302 (0-indexed: 253-301)
    if 254 <= i <= remove_until_line:
        continue
    output.append(line)

with open('server/contact_api.py', 'w', encoding='utf-8') as f:
    f.writelines(output)

print("File cleaned successfully")
