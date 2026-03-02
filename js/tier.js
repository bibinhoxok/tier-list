function createPalette() {
    const palette = document.createElement('div')
    palette.className = `absolute top-0 bottom-0 left-full -ml-[2px] flex flex-col flex-wrap gap-1 p-1 bg-[var(--background-primary)] border-2 border-l-0 border-[var(--background-tertiary)] ${Z_INDEX.TIER_PALETTE} hidden shadow-xl rounded-r w-max max-h-full overflow-hidden`
    return palette
}

function createLabelText(name) {
    const label = document.createElement('div')
    label.className = 'w-full outline-none text-center text-[var(--foreground)] text-shadow-lg/30 px-1 break-words'
    label.contentEditable = 'plaintext-only'
    label.spellcheck = false
    label.textContent = name
    return label
}

function createTierLabel(name, colorBgClass) {
    const container = document.createElement('div')
    container.className = `relative w-16 sm:w-24 shrink-0 flex items-center justify-center font-bold text-base sm:text-xl text-[var(--background-tertiary)] ${colorBgClass} border-r-2 border-[var(--background-tertiary)] transition-colors duration-200`
    const label = createLabelText(name)
    const palette = createPalette()

    tierColors.forEach(c => {
        const btn = document.createElement('button')
        btn.className = `w-6 h-6 shrink-0 cursor-pointer border border-[var(--background-tertiary)] hover:scale-110 transition-transform ${c}`
        btn.addEventListener('mousedown', (e) => {
            e.preventDefault() // Keep focus on label text!
            tierColors.forEach(col => container.classList.remove(col))
            container.classList.add(c)
        })
        palette.appendChild(btn)
    })

    label.addEventListener('focus', () => {
        palette.classList.remove('hidden')
    })

    label.addEventListener('blur', () => {
        palette.classList.add('hidden')
    })

    container.appendChild(label)
    container.appendChild(palette)
    return container
}

function createTierDropZone() {
    const dropZone = document.createElement('div')
    dropZone.className = 'drop-zone flex-1 p-2 flex flex-wrap gap-2 content-start bg-[var(--background-tertiary)]/50 transition-colors [&.hovered]:bg-[var(--foreground)]/5'
    setupDropZone(dropZone)
    return dropZone
}

function createAddBtn() {
    const addBtn = document.createElement('button')
    addBtn.className = 'flex-1 flex items-center justify-center text-[var(--comment)] hover:text-[var(--green)] hover:bg-[var(--background-tertiary)] transition-colors'
    addBtn.title = 'Add tier below'
    addBtn.innerHTML = '<i data-lucide="plus" class="w-5 h-5 pointer-events-none"></i>'
    return addBtn
}

function createRemoveBtn() {
    const removeBtn = document.createElement('button')
    removeBtn.className = 'flex-1 flex items-center justify-center text-[var(--comment)] hover:text-[var(--red)] hover:bg-[var(--background-tertiary)] transition-colors border-t border-[var(--background-tertiary)]'
    removeBtn.title = 'Remove tier'
    removeBtn.innerHTML = '<i data-lucide="x" class="w-5 h-5 pointer-events-none"></i>'
    return removeBtn
}

function createMoveSelectedBtn() {
    const moveBtn = document.createElement('button')
    moveBtn.className = `tier-move-btn flex-1 flex items-center justify-center text-[var(--comment)] hover:text-[var(--cyan)] hover:bg-[var(--background-tertiary)] transition-colors`
    moveBtn.title = 'Add selected items to this tier'
    moveBtn.innerHTML = '<i data-lucide="corner-up-left" class="w-5 h-5 pointer-events-none"></i>'
    return moveBtn
}

function createDragBtn() {
    const dragBtn = document.createElement('button')
    dragBtn.className = 'w-8 flex flex-col items-center justify-center text-[var(--comment)] hover:text-[var(--foreground)] hover:bg-[var(--background-tertiary)] transition-colors cursor-grab active:cursor-grabbing'
    dragBtn.title = 'Drag to reorder tier'
    dragBtn.innerHTML = '<i data-lucide="grip-vertical" class="w-5 h-5 pointer-events-none"></i>'
    dragBtn.draggable = true
    return dragBtn
}

function createTierSettings() {
    const settings = document.createElement('div')
    settings.className = 'shrink-0 bg-[var(--background-secondary)] border-l-2 border-[var(--background-tertiary)] flex transition-opacity duration-200'

    // Column for adding selected items
    const moveCol = document.createElement('div')
    const displayClass = selectedElements.length > 0 ? 'flex ' : 'hidden '
    moveCol.className = `tier-move-col w-10 ${displayClass}flex-col border-r-2 border-[var(--background-tertiary)]`
    const moveBtn = createMoveSelectedBtn()
    moveCol.append(moveBtn)

    // Column for add/remove tier
    const modifyCol = document.createElement('div')
    modifyCol.className = 'w-10 flex flex-col border-r-2 border-[var(--background-tertiary)]'
    const addBtn = createAddBtn()
    const removeBtn = createRemoveBtn()
    modifyCol.append(addBtn, removeBtn)

    const dragBtn = createDragBtn()
    settings.append(moveCol, modifyCol, dragBtn)
    return { settings, addBtn, moveBtn, removeBtn, dragBtn }
}

function createTier(name, colorBgClass) {
    const tierRow = document.createElement('div')
    tierRow.className = 'tier-row flex min-h-[70px] sm:min-h-[90px] relative group border-b-2 border-[var(--background-tertiary)] last:border-b-0 [&.dragging-tier]:opacity-50'

    const label = createTierLabel(name, colorBgClass)
    const dropZone = createTierDropZone()
    const { settings, addBtn, moveBtn, removeBtn, dragBtn } = createTierSettings()

    tierRow.append(label, dropZone, settings)

    // Setup Settings listeners
    addBtn.addEventListener('click', () => {
        const colors = ['bg-[var(--red)]', 'bg-[var(--orange)]', 'bg-[var(--yellow)]', 'bg-[var(--green)]', 'bg-[var(--cyan)]', 'bg-[var(--purple)]', 'bg-[var(--pink)]', 'bg-[var(--comment)]']
        const randomColor = colors[Math.floor(Math.random() * colors.length)]
        const newTierRow = createTier('New', randomColor)
        tierRow.after(newTierRow)
        // Required, dynamically added DOM elements need reinitialization
        lucide.createIcons({ nameAttr: 'data-lucide' })
    })

    removeBtn.addEventListener('click', () => {
        // Move all items to bank
        const items = [...dropZone.querySelectorAll('.draggable-item')]
        items.forEach(item => bank.appendChild(item))
        tierRow.remove()
    })

    moveBtn.addEventListener('click', () => {
        if (selectedElements.length > 0) {
            selectedElements.forEach(item => {
                dropZone.appendChild(item)
            })
            if (typeof deselectAll === 'function') {
                deselectAll()
            }
        }
    })

    // Setup Tier reordering via drag & drop
    dragBtn.addEventListener('dragstart', (e) => {
        draggedTier = tierRow
        e.dataTransfer.effectAllowed = 'move'
        e.dataTransfer.setData('text/plain', 'dummy-tier')
        setTimeout(() => tierRow.classList.add('dragging-tier'), 0)
    })

    dragBtn.addEventListener('dragend', () => {
        if (draggedTier) {
            draggedTier.classList.remove('dragging-tier')
            draggedTier = null
        }
    })

    tierRow.addEventListener('dragover', (e) => {
        // Only trigger if we are actively dragging a tier (not an item)
        if (!draggedTier || draggedTier === tierRow) return
        e.preventDefault()

        const box = tierRow.getBoundingClientRect()
        const offset = e.clientY - box.top - box.height / 2

        if (offset < 0) {
            if (draggedTier.nextElementSibling !== tierRow) {
                tierListContainer.insertBefore(draggedTier, tierRow)
            }
        } else {
            if (draggedTier.previousElementSibling !== tierRow) {
                tierListContainer.insertBefore(draggedTier, tierRow.nextSibling)
            }
        }
    })

    return tierRow
}
