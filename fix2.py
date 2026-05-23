import io
with io.open('index.html', 'r', encoding='utf-8') as f:
    text = f.read()
text = text.replace('anim-fade-up', '')
text = text.replace('group" onmouseover', '" onmouseover')
with io.open('index.html', 'w', encoding='utf-8') as f:
    f.write(text)
