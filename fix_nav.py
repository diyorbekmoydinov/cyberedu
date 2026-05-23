import os, io

link_to_add = '<a href="hire-me.html" style="color: var(--accent-orange); font-weight: bold;">💼 Buyurtma</a>\n        '

count = 0
for file in os.listdir('.'):
    if file.endswith('.html') and file not in ['index.html', 'hire-me.html']:
        with io.open(file, 'r', encoding='utf-8', errors='ignore') as f:
            text = f.read()
        
        # Check if the file has nav-links
        if '<div class="nav-links"' in text:
            # Check if hire-me is already there
            if 'href="hire-me.html"' not in text:
                # Find premium.html and insert before it
                text = text.replace('<a href="premium.html"', link_to_add + '<a href="premium.html"')
                with io.open(file, 'w', encoding='utf-8') as f:
                    f.write(text)
                count += 1

print(f"Added Buyurtma link to {count} files.")
