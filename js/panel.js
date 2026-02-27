closePanelBtn.addEventListener('click', deselectAll)

if (moveSelectedToBankBtn) {
    moveSelectedToBankBtn.addEventListener('click', () => {
        if (selectedElements.length > 0) {
            selectedElements.forEach(item => {
                bank.appendChild(item)
            })
            deselectAll()
            updatePanel()
        }
    })
}

if (moveSelectedToTempBankBtn) {
    moveSelectedToTempBankBtn.addEventListener('click', () => {
        if (selectedElements.length > 0) {
            selectedElements.forEach(item => {
                tempBank.appendChild(item)
            })
            deselectAll()
            updatePanel()
        }
    })
}

itemTitleInput.addEventListener('input', (e) => {
    if (selectedElements.length === 1) {
        const el = selectedElements[0]
        el.dataset.title = e.target.value
        el.title = e.target.value
        if (el.dataset.isText === 'true') {
            el.textContent = e.target.value
            selectedItemPreview.textContent = e.target.value
        }
    }
})

itemNoteInput.addEventListener('input', (e) => {
    if (selectedElements.length === 1) {
        selectedElements[0].dataset.note = e.target.value
    }
})

function selectItem(el, multi = false) {
    if (!multi) {
        deselectAll()
    }

    // Toggle selection if multi
    if (multi && selectedElements.includes(el)) {
        deselectItem(el)
        return
    }

    if (!selectedElements.includes(el)) {
        selectedElements.push(el)
        el.classList.add('outline', 'outline-4', 'outline-[var(--cyan)]', Z_INDEX.SELECTED_ITEM)
    }

    updatePanel()
}

function deselectItem(el) {
    if (selectedElements.includes(el)) {
        el.classList.remove('outline', 'outline-4', 'outline-[var(--cyan)]', Z_INDEX.SELECTED_ITEM)
        selectedElements = selectedElements.filter(item => item !== el)
    }
    updatePanel()
}

function deselectAll() {
    selectedElements.forEach(el => {
        el.classList.remove('outline', 'outline-4', 'outline-[var(--cyan)]', Z_INDEX.SELECTED_ITEM)
    })
    selectedElements = []
    updatePanel()
}

function updatePanel() {
    if (selectedElements.length === 1) {
        const el = selectedElements[0]
        emptyPanelMsg.classList.add('hidden')
        selectedItemView.classList.remove('hidden')
        closePanelBtn.classList.remove('hidden')

        selectedItemPreview.innerHTML = ''
        selectedItemPreview.className = 'w-full aspect-square rounded-lg overflow-hidden flex items-center justify-center font-bold text-5xl shadow-inner'

        if (el.style.backgroundColor && !el.querySelector('img')) {
            selectedItemPreview.style.backgroundColor = el.style.backgroundColor
            selectedItemPreview.textContent = el.textContent
        } else {
            const img = el.querySelector('img')
            if (img) {
                const previewImg = document.createElement('img')
                previewImg.src = img.src
                previewImg.className = 'w-full h-full object-contain'
                selectedItemPreview.appendChild(previewImg)
            }
        }

        itemTitleInput.value = el.dataset.title || ''
        itemNoteInput.value = el.dataset.note || ''
    } else if (selectedElements.length > 1) {
        emptyPanelMsg.textContent = `${selectedElements.length} items selected`
        emptyPanelMsg.classList.remove('hidden')
        selectedItemView.classList.add('hidden')
        closePanelBtn.classList.add('hidden')
    } else {
        emptyPanelMsg.textContent = 'Select an item to view details'
        emptyPanelMsg.classList.remove('hidden')
        selectedItemView.classList.add('hidden')
        closePanelBtn.classList.add('hidden')
    }

    if (moveSelectedToBankBtn) {
        if (selectedElements.length > 0) {
            moveSelectedToBankBtn.classList.remove('hidden')
            moveSelectedToBankBtn.classList.add('inline-flex')
        } else {
            moveSelectedToBankBtn.classList.add('hidden')
            moveSelectedToBankBtn.classList.remove('inline-flex')
        }
    }

    if (resetBoardBtn) {
        if (selectedElements.length > 0) {
            resetBoardBtn.classList.remove('hidden')
            resetBoardBtn.classList.add('inline-flex')
        } else {
            resetBoardBtn.classList.add('hidden')
            resetBoardBtn.classList.remove('inline-flex')
        }
    }

    if (moveSelectedToBankDivider) {
        if (selectedElements.length > 0) {
            moveSelectedToBankDivider.classList.remove('hidden')
            moveSelectedToBankDivider.classList.add('inline-block')
        } else {
            moveSelectedToBankDivider.classList.add('hidden')
            moveSelectedToBankDivider.classList.remove('inline-block')
        }
    }

    if (tempBankControls) {
        if (selectedElements.length > 0) {
            tempBankControls.classList.remove('invisible')
        } else {
            tempBankControls.classList.add('invisible')
        }
    }

    document.querySelectorAll('.tier-move-col').forEach(btn => {
        if (selectedElements.length > 0) {
            btn.classList.remove('hidden')
            btn.classList.add('flex')
        } else {
            btn.classList.add('hidden')
            btn.classList.remove('flex')
        }
    })
}
