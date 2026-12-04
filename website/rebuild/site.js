(() => {
  const links = [...document.querySelectorAll('.walk nav a')];
  const scenes = [...document.querySelectorAll('.scene')];
  function update() {
    const active = scenes.find(scene => '#' + scene.id === location.hash) ?? scenes[0];
    for (const scene of scenes) {
      const enter = scene === active && scene.hidden;
      scene.hidden = scene !== active;
      scene.toggleAttribute('data-entering', enter);
    }
    for (const link of links) {
      if (link.hash === '#' + active.id) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    }
  }
  window.addEventListener('hashchange', update);
  update();
})();
