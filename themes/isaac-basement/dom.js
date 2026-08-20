(ctx) => {
  const body = document.body
  const stage = document.createElement('div')
  const leftTorch = document.createElement('i')
  const rightTorch = document.createElement('i')
  const door = document.createElement('i')

  stage.className = 'isaacStage'
  stage.dataset.isaacStage = ''
  stage.setAttribute('aria-hidden', 'true')
  leftTorch.className = 'isaacTorch isaacTorchLeft'
  rightTorch.className = 'isaacTorch isaacTorchRight'
  door.className = 'isaacDoor'
  stage.append(leftTorch, rightTorch, door)

  body.dataset.dshIsaac = ''
  body.prepend(stage)

  let semanticFrame = 0
  const classifyMode = (text) => {
    if (/PTC/i.test(text)) return 'ptc'
    if (/极简|Minimal/i.test(text)) return 'minimal'
    if (/创造|Creative/i.test(text)) return 'creative'
    if (/标准|Standard/i.test(text)) return 'standard'
    return 'generic'
  }
  const syncSemanticItems = () => {
    semanticFrame = 0
    document.querySelectorAll('.cubgiG_seat').forEach((button) => {
      button.dataset.isaacAgentMode = classifyMode(button.textContent || '')
    })
    document.querySelectorAll('.cubgiG_item').forEach((item) => {
      const button = item.closest('button')
      const name = item.querySelector('.cubgiG_itemName')
      if (button) button.dataset.isaacMode = classifyMode(name?.textContent || '')
    })
    document.querySelectorAll('button[role="menuitem"]').forEach((button) => {
      const text = (button.textContent || '').trim()
      if (text === 'Read Only') button.dataset.isaacAccess = 'read'
      else if (text === 'Workspace Write') button.dataset.isaacAccess = 'write'
      else if (text === 'Full access') button.dataset.isaacAccess = 'full'
    })
    document.querySelectorAll('.wSkVaW_scrollBody button').forEach((button) => {
      const text = (button.textContent || '').trim()
      if (text === '加载更早' || text === 'Load earlier') button.dataset.isaacLoadEarlier = ''
    })

    // Tag icon-bearing elements with stable data attributes so CSS no longer
    // depends on hashed class names. If a hash stops matching, the element is
    // not tagged and DSH's original icon remains visible.
    document.querySelectorAll('.hHd-Xa_toggle').forEach((el) => { el.dataset.isaacIcon = 'toggle' })
    document.querySelectorAll('.qDHVXG_searchButton').forEach((el) => { el.dataset.isaacIcon = 'search' })
    document.querySelectorAll('.uV2eYG_add').forEach((el) => { el.dataset.isaacIcon = 'add' })
    document.querySelectorAll('.VOzbGW_trigger').forEach((el) => { el.dataset.isaacIcon = 'settings' })
    document.querySelectorAll('.pXSMma_workspace').forEach((el) => { el.dataset.isaacIcon = 'workspace' })
    document.querySelectorAll(
      'button[aria-label*="Read Only"] .Sh0Q9G_triggerIcon, ' +
      'button[aria-label*="Workspace Write"] .Sh0Q9G_triggerIcon, ' +
      'button[aria-label*="Full access"] .Sh0Q9G_triggerIcon',
    ).forEach((el) => { el.dataset.isaacAccessIcon = '' })
    document.querySelectorAll('.cubgiG_seat').forEach((seat) => {
      const icon = seat.querySelector('.cubgiG_seatIcon')
      if (icon) icon.dataset.isaacAgentIcon = ''
    })
    document.querySelectorAll('button[data-isaac-mode] .cubgiG_item').forEach((item) => {
      item.dataset.isaacModeIcon = ''
      const name = item.querySelector('.cubgiG_itemName')
      const desc = item.querySelector('.cubgiG_itemDesc')
      if (name) name.dataset.isaacModeName = ''
      if (desc) desc.dataset.isaacModeDesc = ''
    })
    document.querySelectorAll('.YDXeBa_sessionRow').forEach((row) => {
      row.dataset.isaacSession = ''
      if (row.classList.contains('YDXeBa_selected')) row.dataset.isaacSelected = ''
      else delete row.dataset.isaacSelected
    })
    document.querySelectorAll('.YDXeBa_folder').forEach((folder) => {
      folder.dataset.isaacFolder = ''
      if (folder.classList.contains('YDXeBa_folderActive')) folder.dataset.isaacFolderActive = ''
      else delete folder.dataset.isaacFolderActive
    })
    document.querySelectorAll('.YDXeBa_projectRow').forEach((el) => { el.dataset.isaacProject = '' })
  }
  const scheduleSemanticSync = () => {
    if (!semanticFrame) semanticFrame = requestAnimationFrame(syncSemanticItems)
  }
  const semanticObserver = new MutationObserver(scheduleSemanticSync)
  semanticObserver.observe(body, { childList: true, subtree: true, characterData: true })
  syncSemanticItems()

  ctx.effect(() => () => {
    semanticObserver.disconnect()
    if (semanticFrame) cancelAnimationFrame(semanticFrame)
    document.querySelectorAll('[data-isaac-agent-mode]').forEach((node) => delete node.dataset.isaacAgentMode)
    document.querySelectorAll('[data-isaac-mode]').forEach((node) => delete node.dataset.isaacMode)
    document.querySelectorAll('[data-isaac-access]').forEach((node) => delete node.dataset.isaacAccess)
    document.querySelectorAll('[data-isaac-load-earlier]').forEach((node) => delete node.dataset.isaacLoadEarlier)
    document.querySelectorAll('[data-isaac-icon]').forEach((node) => delete node.dataset.isaacIcon)
    document.querySelectorAll('[data-isaac-access-icon]').forEach((node) => delete node.dataset.isaacAccessIcon)
    document.querySelectorAll('[data-isaac-agent-icon]').forEach((node) => delete node.dataset.isaacAgentIcon)
    document.querySelectorAll('[data-isaac-mode-icon]').forEach((node) => delete node.dataset.isaacModeIcon)
    document.querySelectorAll('[data-isaac-mode-name]').forEach((node) => delete node.dataset.isaacModeName)
    document.querySelectorAll('[data-isaac-mode-desc]').forEach((node) => delete node.dataset.isaacModeDesc)
    document.querySelectorAll('[data-isaac-session]').forEach((node) => delete node.dataset.isaacSession)
    document.querySelectorAll('[data-isaac-selected]').forEach((node) => delete node.dataset.isaacSelected)
    document.querySelectorAll('[data-isaac-folder]').forEach((node) => delete node.dataset.isaacFolder)
    document.querySelectorAll('[data-isaac-folder-active]').forEach((node) => delete node.dataset.isaacFolderActive)
    document.querySelectorAll('[data-isaac-project]').forEach((node) => delete node.dataset.isaacProject)
    stage.remove()
    delete body.dataset.dshIsaac
  }, 'isaac-theme: ambient room stage')
}
