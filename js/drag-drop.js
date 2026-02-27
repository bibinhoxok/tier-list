function setupDropZone(zone) {
    zone.addEventListener('dragover', (e) => {
        // Prevent tier reordering and item dropping interfering
        if (draggedTier) return

        e.preventDefault() // Necessary to allow dropping
        e.dataTransfer.dropEffect = 'move'

        const afterElement = getDragAfterElement(zone, e.clientX, e.clientY)

        if (draggedElements.length > 0) {
            const lastElement = draggedElements[draggedElements.length - 1]
            if (afterElement == null) {
                if (lastElement.parentElement !== zone || lastElement.nextElementSibling !== null) {
                    draggedElements.forEach(el => zone.appendChild(el))
                }
            } else {
                if (lastElement.parentElement !== zone || lastElement.nextElementSibling !== afterElement) {
                    draggedElements.forEach(el => zone.insertBefore(el, afterElement))
                }
            }
        }
    })

    zone.addEventListener('dragenter', (e) => {
        if (draggedTier) return
        e.preventDefault()
        if ((zone !== bank && zone !== tempBank) || (draggedElements.length > 0 && draggedElements[0].parentElement !== zone)) {
            zone.classList.add('hovered')
        }
    })

    zone.addEventListener('dragleave', (e) => {
        if (draggedTier) return
        if (!zone.contains(e.relatedTarget)) {
            zone.classList.remove('hovered')
        }
    })

    zone.addEventListener('drop', (e) => {
        if (draggedTier) return
        e.preventDefault()
        zone.classList.remove('hovered')
    })
}

function getDragAfterElement(container, x, y) {
    const draggableElements = [...container.querySelectorAll('.draggable-item:not(.dragging)')]

    for (const child of draggableElements) {
        const box = child.getBoundingClientRect()
        const childCenterX = box.left + box.width / 2

        // gap-2 is 8px, handle the space between rows
        const isAboveRow = y < box.top - 4
        const isSameRow = y >= box.top - 4 && y <= box.bottom + 4
        const isBeforeInRow = isSameRow && x < childCenterX

        if (isAboveRow || isBeforeInRow) {
            return child
        }
    }

    return null
}

function addDragEvents(el) {
    el.addEventListener('click', (e) => {
        // Prevent clicking if we just finished dragging
        if (!el.classList.contains('dragging')) {
            if ((e.ctrlKey || e.metaKey) && e.shiftKey) {
                deselectItem(el)
            } else if (e.shiftKey) {
                if (selectedElements.length === 1 && selectedElements[0].parentElement === el.parentElement) {
                    const parent = el.parentElement
                    const items = Array.from(parent.querySelectorAll('.draggable-item'))
                    const startIdx = items.indexOf(selectedElements[0])
                    const endIdx = items.indexOf(el)

                    const minIdx = Math.min(startIdx, endIdx)
                    const maxIdx = Math.max(startIdx, endIdx)

                    for (let i = minIdx; i <= maxIdx; i++) {
                        if (!selectedElements.includes(items[i])) {
                            selectedElements.push(items[i])
                            items[i].classList.add('outline', 'outline-4', 'outline-[var(--cyan)]', Z_INDEX.SELECTED_ITEM)
                        }
                    }
                    updatePanel()
                } else {
                    selectItem(el, false)
                }
            } else {
                selectItem(el, e.ctrlKey || e.metaKey)
            }
            e.stopPropagation()
        }
    })

    el.addEventListener('dragstart', (e) => {
        if (!selectedElements.includes(el)) {
            selectItem(el, false)
        }

        draggedElements = [...selectedElements]

        e.dataTransfer.effectAllowed = 'move'
        e.dataTransfer.setData('text/plain', 'dummy-item')
        setTimeout(() => {
            draggedElements.forEach(item => item.classList.add('dragging'))
            document.body.classList.add('dragging')
        }, 0)
    })

    el.addEventListener('dragend', () => {
        draggedElements.forEach(item => item.classList.remove('dragging'))
        document.body.classList.remove('dragging')
        draggedElements = []

        document.querySelectorAll('.drop-zone').forEach(zone => zone.classList.remove('hovered'))
    })
}

// Global drag auto-scroll
document.addEventListener('dragover', (e) => {
    // Only auto-scroll when dragging something we care about
    if (draggedElements.length === 0 && !draggedTier) return;

    const threshold = 50; // pixels from the edge
    const maxSpeed = 15;

    let scrollY = 0;
    if (e.clientY < threshold) {
        // Scroll up
        scrollY = -maxSpeed * (1 - e.clientY / threshold);
    } else if (e.clientY > window.innerHeight - threshold) {
        // Scroll down
        scrollY = maxSpeed * (1 - (window.innerHeight - e.clientY) / threshold);
    }

    if (scrollY !== 0) {
        window.scrollBy(0, scrollY);
    }
});
