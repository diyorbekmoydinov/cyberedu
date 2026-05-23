import os, io

count = 0
for file in os.listdir('.'):
    if file.endswith('.html') and file != 'index.html':
        with io.open(file, 'r', encoding='utf-8', errors='ignore') as f:
            text = f.read()
        if 'hacker-cards.css' not in text and 'cyber-effects.css' in text:
            text = text.replace(
                'css/cyber-effects.css',
                'css/cyber-effects.css">\n  <link rel="stylesheet" href="css/hacker-cards.css?v=4.0'
            )
            with io.open(file, 'w', encoding='utf-8') as f:
                f.write(text)
            count += 1

print(f'Added hacker-cards.css to {count} files')
