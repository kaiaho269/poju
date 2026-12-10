// ↓-nuoli ohjepaneelin alareunaan niin kauan kuin tekstiä on jäljellä.
// Nuolen napautus vierittää sivua eteenpäin. Koko sivu vierii, ei laatikko.
(function () {
  function asenna() {
    document.querySelectorAll(".ohjepaneeli").forEach(function (paneeli) {
      if (paneeli.querySelector(".jatkuu")) return;
      var jatkuu = document.createElement("div");
      jatkuu.className = "jatkuu";
      var nappi = document.createElement("button");
      nappi.type = "button";
      nappi.setAttribute("aria-label", "Teksti jatkuu, vieritä alaspäin");
      nappi.textContent = "↓";
      jatkuu.appendChild(nappi);
      paneeli.appendChild(jatkuu);

      function paivita() {
        var loppu = paneeli.getBoundingClientRect().bottom <= window.innerHeight + 8;
        jatkuu.classList.toggle("piilossa", loppu);
      }

      nappi.addEventListener("click", function () {
        window.scrollBy({ top: window.innerHeight * 0.5, behavior: "smooth" });
      });
      window.addEventListener("scroll", paivita, { passive: true });
      window.addEventListener("resize", paivita);
      paivita();
    });
  }
  // Material for MkDocs: document$ toimii myös sivujen välillä siirryttäessä.
  if (window.document$) {
    window.document$.subscribe(asenna);
  } else {
    document.addEventListener("DOMContentLoaded", asenna);
  }
})();
