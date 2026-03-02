function getTierListData() {
    const data = {
        title: tierListTitle ? tierListTitle.textContent : 'Tier List Maker',
        tiers: [],
        bank: []
    }

    // Serialize Tiers
    const tierRows = document.querySelectorAll('.tier-row')
    tierRows.forEach(tierRow => {
        const labelContainer = tierRow.children[0]
        const labelDiv = labelContainer.querySelector('div[contenteditable="plaintext-only"]')
        const name = labelDiv.textContent

        const colorClass = Array.from(labelContainer.classList).find(cls => cls.startsWith('bg-') && !cls.includes('background'))

        const tierData = {
            name,
            color: colorClass || 'bg-[var(--background-tertiary)]',
            items: []
        }

        const dropZone = tierRow.children[1]
        const items = dropZone.querySelectorAll('.draggable-item')
        items.forEach(item => {
            tierData.items.push(serializeItem(item))
        })

        data.tiers.push(tierData)
    })

    // Serialize Bank
    const bankItems = bank.querySelectorAll('.draggable-item')
    bankItems.forEach(item => {
        data.bank.push(serializeItem(item))
    })

    return data
}

// Export button
if (exportBtn) {
    exportBtn.addEventListener('click', () => {
        const data = getTierListData()

        const dataStr = "data:text/jsoncharset=utf-8," + encodeURIComponent(JSON.stringify(data))
        const downloadAnchorNode = document.createElement('a')

        // Create a custom filename: SiteName_TitleName_DateModified.json
        const siteName = 'tier-list-maker'
        const titleName = (tierListTitle ? tierListTitle.textContent : 'untitled').replace(/[^a-z0-9]/gi, '-').toLowerCase()

        // Format date as YYYY-MM-DD_HH-MM-SS
        const now = new Date()
        const dateStr = now.getFullYear() + '-' +
            String(now.getMonth() + 1).padStart(2, '0') + '-' +
            String(now.getDate()).padStart(2, '0') + '_' +
            String(now.getHours()).padStart(2, '0') + '-' +
            String(now.getMinutes()).padStart(2, '0') + '-' +
            String(now.getSeconds()).padStart(2, '0')

        const fileName = `${siteName}_${titleName}_${dateStr}.json`

        downloadAnchorNode.setAttribute("href", dataStr)
        downloadAnchorNode.setAttribute("download", fileName)
        document.body.appendChild(downloadAnchorNode)
        downloadAnchorNode.click()
        downloadAnchorNode.remove()
    })
}

function serializeItem(item) {
    const isText = item.dataset.isText === 'true'
    const title = item.dataset.title || ''
    const note = item.dataset.note || ''

    let content = ''
    let bgColor = ''

    if (isText) {
        content = item.textContent
        bgColor = item.style.backgroundColor
    } else {
        const img = item.querySelector('img')
        content = img ? img.src : ''
    }

    return {
        isText,
        content,
        title,
        note,
        bgColor
    }
}

if (importUpload) {
    importUpload.addEventListener('change', (e) => {
        const file = e.target.files[0]
        if (!file) return

        const reader = new FileReader()
        reader.onload = (event) => {
            try {
                const data = JSON.parse(event.target.result)
                loadFromJSON(data)
            } catch (err) {
                alert('Failed to parse JSON file.')
                console.error(err)
            }
        }
        reader.readAsText(file)
        importUpload.value = ''
    })
}

function loadFromJSON(data) {
    // Clear existing
    tierListContainer.innerHTML = ''
    bank.innerHTML = ''
    if (typeof deselectAll === 'function') {
        deselectAll()
    }

    if (tierListTitle && data.title) {
        tierListTitle.textContent = data.title
    }

    if (data.tiers) {
        data.tiers.forEach(t => {
            const tierRow = createTier(t.name, t.color)
            tierListContainer.appendChild(tierRow)
            const dropZone = tierRow.querySelector('.drop-zone')

            if (t.items) {
                t.items.forEach(itemData => {
                    createDraggableItem(itemData.content, itemData.isText, itemData.title, itemData.bgColor, itemData.note, dropZone)
                })
            }
        })
    }

    if (data.bank) {
        data.bank.forEach(itemData => {
            createDraggableItem(itemData.content, itemData.isText, itemData.title, itemData.bgColor, itemData.note, bank)
        })
    }

    lucide.createIcons({ nameAttr: 'data-lucide' })
}
