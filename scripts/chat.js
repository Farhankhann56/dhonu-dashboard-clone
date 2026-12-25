// Delegated so it also works when chat.html is loaded inside the dashboard
document.addEventListener('click', function (e) {
  const hamburger = e.target.closest('.hamburger');
  const onOverlay = e.target.closest('.sidebar-overlay');
  const sidebar = document.querySelector('.chat-sidebar');
  if (!sidebar) return;
  // tap outside the open list closes it
  const outside = sidebar.classList.contains('active') && !sidebar.contains(e.target);
  if (!hamburger && !onOverlay && !outside) return;

  const overlay = document.querySelector('.sidebar-overlay');
  const open = hamburger ? !sidebar.classList.contains('active') : false;
  sidebar.classList.toggle('active', open);
  if (overlay) overlay.classList.toggle('active', open);
});
