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
    stage.remove()
    delete body.dataset.dshIsaac
  }, 'isaac-theme: ambient room stage')
}
