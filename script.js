document.addEventListener('DOMContentLoaded', () => {
    const memoGrid = document.getElementById('memo-container');
    const addBtn = document.getElementById('add-btn');
    const modal = document.getElementById('memo-modal');
    const closeBtn = document.getElementById('close-modal');
    const saveBtn = document.getElementById('save-memo');
    const memoText = document.getElementById('memo-text');
    const modalTitle = document.getElementById('modal-title');
    const emptyState = document.getElementById('empty-state');

    let memos = JSON.parse(localStorage.getItem('memos')) || [];
    let currentEditId = null;

    function renderMemos() {
        // Clear existing memos except empty state
        const existingCards = memoGrid.querySelectorAll('.memo-card');
        existingCards.forEach(card => card.remove());

        if (memos.length === 0) {
            emptyState.style.display = 'block';
        } else {
            emptyState.style.display = 'none';
            memos.forEach(memo => {
                const card = createMemoCard(memo);
                memoGrid.appendChild(card);
            });
        }
    }

    function createMemoCard(memo) {
        const card = document.createElement('div');
        card.className = 'memo-card';
        card.innerHTML = `
            <div class="memo-actions">
                <button class="action-btn edit"><i class="fas fa-pen"></i></button>
                <button class="action-btn delete"><i class="fas fa-trash"></i></button>
            </div>
            <div class="memo-content">${escapeHtml(memo.content)}</div>
            <div class="memo-date">${new Date(memo.date).toLocaleDateString()}</div>
        `;

        // Add event listeners directly to buttons to avoid global scope issues
        const editBtn = card.querySelector('.edit');
        const deleteBtn = card.querySelector('.delete');

        editBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            openModal(memo.id);
        });

        deleteBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            deleteMemo(memo.id);
        });

        return card;
    }

    function saveMemo() {
        const content = memoText.value.trim();
        if (!content) return;

        if (currentEditId) {
            // Edit existing
            const index = memos.findIndex(m => m.id === currentEditId);
            if (index !== -1) {
                memos[index].content = content;
                memos[index].date = new Date().toISOString();
            }
        } else {
            // Add new
            const newMemo = {
                id: Date.now(),
                content: content,
                date: new Date().toISOString()
            };
            memos.unshift(newMemo); // Add to beginning
        }

        localStorage.setItem('memos', JSON.stringify(memos));
        closeModal();
        renderMemos();
    }

    function deleteMemo(id) {
        if (confirm('이 메모를 삭제하시겠습니까?')) {
            memos = memos.filter(m => m.id !== id);
            localStorage.setItem('memos', JSON.stringify(memos));
            renderMemos();
        }
    }

    function openModal(id = null) {
        currentEditId = id;
        if (id) {
            const memo = memos.find(m => m.id === id);
            if (memo) {
                memoText.value = memo.content;
                modalTitle.textContent = 'Edit Memo';
            }
        } else {
            memoText.value = '';
            modalTitle.textContent = 'New Memo';
        }
        modal.classList.remove('hidden');
        memoText.focus();
    }

    function closeModal() {
        modal.classList.add('hidden');
        currentEditId = null;
    }

    function escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML.replace(/\n/g, '<br>');
    }

    // Event Listeners
    addBtn.addEventListener('click', () => openModal());
    closeBtn.addEventListener('click', closeModal);
    saveBtn.addEventListener('click', saveMemo);

    // Close modal on outside click
    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
    });

    // Initial Render
    renderMemos();
});
