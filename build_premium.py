import sys

with open('index.html', 'r', encoding='utf-8') as f:
    index_content = f.read()

with open('home.html', 'r', encoding='utf-8') as f:
    home_content = f.read()

# Extract navbar from home.html
nav_start = home_content.find('<nav class="navbar"')
nav_end = home_content.find('</nav>') + 6
navbar = home_content[nav_start:nav_end]

# Remove the 'hasAccessGranted' redirect from index
redirect_str = """    if (localStorage.getItem('hasAccessGranted')) {
      window.location.replace('home.html');
    }"""
index_content = index_content.replace(redirect_str, '')

# Change title
index_content = index_content.replace('HunterEdu.uz — Platformaga Kirish', 'Premium Paketlar — HunterEdu.uz')

# Add padding to body so navbar doesn't overlap
style_idx = index_content.find('</style>')
index_content = index_content[:style_idx] + " .gateway-container { padding-top: 100px; }\n" + index_content[style_idx:]

# Insert navbar right after <body>
body_tag = '<body>'
body_idx = index_content.find(body_tag)
if body_idx != -1:
    body_idx += len(body_tag)
    
    shared_loader = '<script src="js/shared-loader.js"></script>'
    new_content = index_content[:body_idx] + '\n' + navbar + '\n' + index_content[body_idx:]
    
    body_end_idx = new_content.rfind('</body>')
    new_content = new_content[:body_end_idx] + shared_loader + '\n' + new_content[body_end_idx:]
    
    with open('premium.html', 'w', encoding='utf-8') as f:
        f.write(new_content)
    print("premium.html recreated successfully.")
else:
    print("Could not find <body> tag")
