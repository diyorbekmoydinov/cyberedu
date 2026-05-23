import os
import glob

# The snippets to inject into <head>
head_snippet = """
  <!-- PWA Setup -->
  <link rel="manifest" href="manifest.json">
  <meta name="theme-color" content="#0a0a0f">
  <link rel="apple-touch-icon" href="assets/icons/icon-192.png">
  <meta name="apple-mobile-web-app-capable" content="yes">
  <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
"""

# The snippet to inject into JS (or before </body>) to register Service Worker
script_snippet = """
  <!-- PWA Service Worker Registration -->
  <script>
    if ('serviceWorker' in navigator) {
      window.addEventListener('load', () => {
        navigator.serviceWorker.register('sw.js')
          .then(registration => {
            console.log('[PWA] ServiceWorker registered with scope:', registration.scope);
          })
          .catch(error => {
            console.error('[PWA] ServiceWorker registration failed:', error);
          });
      });
    }
  </script>
"""

def inject_pwa_tags():
    html_files = glob.glob('*.html')
    
    for file in html_files:
        with open(file, 'r', encoding='utf-8') as f:
            content = f.read()

        changed = False

        # Inject head snippet if not present
        if '<link rel="manifest"' not in content:
            if '</head>' in content:
                content = content.replace('</head>', f'{head_snippet}\n</head>')
                changed = True
        
        # Inject script snippet if not present
        if 'navigator.serviceWorker.register' not in content:
            if '</body>' in content:
                content = content.replace('</body>', f'{script_snippet}\n</body>')
                changed = True
        
        if changed:
            with open(file, 'w', encoding='utf-8') as f:
                f.write(content)
            print(f"Injected PWA to: {file}")

if __name__ == "__main__":
    inject_pwa_tags()
    print("Done applying PWA setup to all HTML files.")
