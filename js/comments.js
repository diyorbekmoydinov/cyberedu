/**
 * HunterEdu Haqiqiy Kamentariya Tizimi
 * Backend (/api/comments) bilan ishlaydi
 */

class CommentSystem {
    constructor(containerId, postId) {
        this.container = document.getElementById(containerId);
        this.postId = postId;
        this.apiUrl = 'http://localhost:8000/api/comments'; // Backend API
        
        if(this.container) {
            this.init();
        }
    }

    async init() {
        this.renderSkeleton();
        await this.loadComments();
    }

    renderSkeleton() {
        this.container.innerHTML = `
            <div class="comments-wrapper" style="margin-top: 40px; border-top: 1px solid rgba(0,255,136,0.1); padding-top: 30px;">
                <h3 style="font-family: var(--font-mono); margin-bottom: 20px;">Izohlar (<span id="comments-count">0</span>)</h3>
                
                <div class="comment-form" style="margin-bottom: 30px; display: flex; gap: 15px; align-items: flex-start;">
                    <div class="comment-avatar" style="width: 45px; height: 45px; border-radius: 50%; background: var(--bg-tertiary); display:flex; align-items:center; justify-content:center; border: 1px solid var(--border-glass);">
                        👤
                    </div>
                    <div style="flex: 1;">
                        <textarea id="comment-input" placeholder="Izoh yozing..." style="width: 100%; min-height: 80px; background: rgba(255,255,255,0.03); border: 1px solid var(--border-glass); border-radius: var(--radius-md); padding: 12px; color: var(--text-primary); font-family: var(--font-main); resize: vertical; outline: none; transition: border-color 0.3s;"></textarea>
                        <div style="text-align: right; margin-top: 10px;">
                            <button id="submit-comment" class="btn btn-primary btn-sm">Jo'natish</button>
                        </div>
                        <div id="comment-error" style="color: var(--accent-red); font-size: 0.85rem; margin-top: 5px; display: none;"></div>
                    </div>
                </div>

                <div id="comments-list" style="display: flex; flex-direction: column; gap: 20px;">
                    <p style="color: var(--text-tertiary); text-align: center; font-size: 0.9rem;">Izohlar yuklanmoqda...</p>
                </div>
            </div>
        `;

        document.getElementById('submit-comment').addEventListener('click', () => this.submitComment());
        
        // Textarea focus style
        const input = document.getElementById('comment-input');
        input.addEventListener('focus', () => input.style.borderColor = 'rgba(0,255,136,0.5)');
        input.addEventListener('blur', () => input.style.borderColor = 'var(--border-glass)');
    }

    async loadComments() {
        try {
            // Agar haqiqiy backend ishlayotgan bo'lsa:
            const response = await fetch(`${this.apiUrl}/${this.postId}`);
            if(!response.ok) throw new Error("API xatosi");
            const comments = await response.json();
            this.displayComments(comments);
        } catch(e) {
            console.error(e);
            // Fallback for LocalStorage (if backend is not running)
            const local = JSON.parse(localStorage.getItem('he_comments_'+this.postId) || '[]');
            this.displayComments(local);
        }
    }

    displayComments(comments) {
        document.getElementById('comments-count').textContent = comments.length;
        const list = document.getElementById('comments-list');
        
        if(comments.length === 0) {
            list.innerHTML = `<p style="color: var(--text-tertiary); text-align: center; font-size: 0.9rem;">Hozircha izohlar yo'q. Birinchi bo'lib izoh yozing!</p>`;
            return;
        }

        list.innerHTML = comments.map(c => `
            <div class="comment-item" style="display: flex; gap: 15px; animation: modalIn 0.3s ease;">
                <div class="comment-avatar" style="width: 45px; height: 45px; border-radius: 50%; background: var(--bg-tertiary); display:flex; align-items:center; justify-content:center; border: 1px solid var(--border-glass); font-weight:bold; color:var(--accent-green); flex-shrink:0;">
                    ${c.author_username ? c.author_username.charAt(0).toUpperCase() : 'U'}
                </div>
                <div style="flex: 1; background: rgba(255,255,255,0.02); padding: 15px; border-radius: var(--radius-md); border: 1px solid var(--border-glass);">
                    <div style="display: flex; justify-content: space-between; margin-bottom: 8px;">
                        <strong style="color: var(--text-primary); font-size: 0.95rem;">${c.author_username || 'Foydalanuvchi'}</strong>
                        <span style="color: var(--text-tertiary); font-size: 0.8rem;">${new Date(c.created_at).toLocaleString('uz-UZ')}</span>
                    </div>
                    <p style="color: var(--text-secondary); font-size: 0.95rem; line-height: 1.6; margin: 0;">${this.escapeHtml(c.content)}</p>
                </div>
            </div>
        `).join('');
    }

    async submitComment() {
        const input = document.getElementById('comment-input');
        const errorEl = document.getElementById('comment-error');
        const content = input.value.trim();
        
        if(!content) {
            errorEl.textContent = "Iltimos, izoh yozing!";
            errorEl.style.display = 'block';
            return;
        }
        
        errorEl.style.display = 'none';
        const btn = document.getElementById('submit-comment');
        btn.disabled = true;
        btn.textContent = "Yuborilmoqda...";

        const token = localStorage.getItem('token'); // get auth token

        try {
            if(!token) throw new Error("not_logged_in");

            const response = await fetch(this.apiUrl, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({
                    post_id: this.postId,
                    content: content
                })
            });

            if(!response.ok) throw new Error("API xatosi");
            
            input.value = '';
            await this.loadComments();
            
        } catch(e) {
            console.error(e);
            if(e.message === "not_logged_in" || e.message === "API xatosi") {
                // FALLBACK: If API is down or not logged in, use localStorage for demonstration
                const local = JSON.parse(localStorage.getItem('he_comments_'+this.postId) || '[]');
                const mockUsername = localStorage.getItem('username') || 'Mehmon ' + Math.floor(Math.random()*1000);
                local.unshift({
                    id: Date.now(),
                    content: content,
                    author_username: mockUsername,
                    created_at: new Date().toISOString()
                });
                localStorage.setItem('he_comments_'+this.postId, JSON.stringify(local));
                input.value = '';
                this.displayComments(local);
            } else {
                errorEl.textContent = "Xatolik yuz berdi.";
                errorEl.style.display = 'block';
            }
        } finally {
            btn.disabled = false;
            btn.textContent = "Jo'natish";
        }
    }

    escapeHtml(unsafe) {
        return unsafe
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#039;")
            .replace(/\n/g, "<br>");
    }
}
