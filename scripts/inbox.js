function initializeMobileMenu() {
  const container = document.querySelector('.inbox-container') || document.body;
  
  function attachHandlers() {
    const checkbox = container.querySelector('#mobile-menu-checkbox') || container.querySelector('.mobile-menu-checkbox');
    const overlay = container.querySelector('.sidebar-overlay');
    const sidebar = container.querySelector('.sidebar-inbox') || container.querySelector('.sidebar');
    
    if (!checkbox || !overlay) return false;
    
    function toggleSidebar(isOpen) {
      if (isOpen) {
        overlay.style.display = 'block';
        setTimeout(() => overlay.style.opacity = '1', 10);
        if (sidebar) sidebar.classList.add('open');
      } else {
        overlay.style.opacity = '0';
        setTimeout(() => overlay.style.display = 'none', 300);
        if (sidebar) sidebar.classList.remove('open');
      }
    }
    
    checkbox.onchange = () => toggleSidebar(checkbox.checked);
    
    overlay.onclick = () => {
      checkbox.checked = false;
      toggleSidebar(false);
    };
    
    return true;
  }
  
  if (!attachHandlers()) {
    setTimeout(() => attachHandlers(), 100);
  }
}

document.addEventListener('DOMContentLoaded', () => initializeMobileMenu());
window.initializeMobileMenu = initializeMobileMenu;
