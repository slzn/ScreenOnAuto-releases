/* Install and introduction videos (_includes/{install,intro}-video.html): swap the cover for the YouTube player on click.
   Phones get the vertical upload, wider screens the 16:9 one — the same 640px split as the cover.
   The introduction video has no data-tall: 16:9 everywhere. */
document.querySelectorAll(".ivideo > a").forEach(function (link) {
  link.addEventListener("click", function (e) {
    if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;   /* open in a new tab as usual */
    e.preventDefault();
    var tall = link.dataset.tall && matchMedia("(max-width: 640px)").matches;
    var fig = link.parentNode, lang = fig.dataset.lang;
    var frame = document.createElement("iframe");
    frame.src = "https://www.youtube-nocookie.com/embed/" + (tall ? link.dataset.tall : link.dataset.wide) +
      "?autoplay=1&playsinline=1&rel=0&hl=" + lang + "&cc_load_policy=1&cc_lang_pref=" + lang;
    frame.title = link.getAttribute("aria-label");
    frame.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
    frame.allowFullscreen = true;
    frame.referrerPolicy = "strict-origin-when-cross-origin";   /* the player refuses to run without a referrer */
    frame.className = tall ? "tall" : "wide";
    fig.replaceChild(frame, link);
    frame.focus();
  });
});
