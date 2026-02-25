// Setup drop zone for the bank initially
setupDropZone(bank)

// Initialize default tiers
const defaultTiers = [
    { name: 'S', color: 'bg-[var(--red)]' },
    { name: 'A', color: 'bg-[var(--orange)]' },
    { name: 'B', color: 'bg-[var(--yellow)]' },
    { name: 'C', color: 'bg-[var(--green)]' },
    { name: 'D', color: 'bg-[var(--cyan)]' }
]

defaultTiers.forEach(t => {
    tierListContainer.appendChild(createTier(t.name, t.color))
})

// Reset board functionality
if (resetBoardBtn) {
    resetBoardBtn.addEventListener('click', () => {
        const tierItems = document.querySelectorAll('.tier-row .draggable-item')
        tierItems.forEach(item => bank.appendChild(item))
    })
}

// Deselect when clicking outside
document.addEventListener('click', (e) => {
    if (!e.target.closest('.draggable-item') && !e.target.closest('#item-details-panel')) {
        if (typeof deselectAll === 'function') {
            deselectAll()
        }
    }
})

// Render all initial Lucide icons
lucide.createIcons()
