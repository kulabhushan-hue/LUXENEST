document.addEventListener("DOMContentLoaded", () => {
  const orbitShell = document.getElementById("orbitShell");
  const logoCore = document.getElementById("logoCore");
  let hideTimer = null;

  if (!orbitShell || !logoCore) return;

  const showOrbit = () => {
    clearTimeout(hideTimer);
    orbitShell.classList.add("is-active");
  };

  const hideOrbit = () => {
    clearTimeout(hideTimer);
    hideTimer = setTimeout(() => {
      orbitShell.classList.remove("is-active");
    }, 1800);
  };

  [logoCore, orbitShell].forEach((element) => {
    element.addEventListener("mouseenter", showOrbit);
    element.addEventListener("mouseleave", hideOrbit);
  });

  logoCore.addEventListener("focus", showOrbit);
  logoCore.addEventListener("blur", hideOrbit);
});
function showDiv(){
    document.getElementById("list").style.display = "block";
}
