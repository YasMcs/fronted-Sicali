<script>
  const avatar = document.getElementById('avatar');
  const menu = document.getElementById('menu-opciones');

  avatar.addEventListener('click', () => {
    menu.style.display = menu.style.display === 'flex' ? 'none' : 'flex';
  });

  // Cierra el menú al hacer clic fuera
  document.addEventListener('click', (e) => {
    if (!avatar.contains(e.target) && !menu.contains(e.target)) {
      menu.style.display = 'none';
    }
  });
</script>
