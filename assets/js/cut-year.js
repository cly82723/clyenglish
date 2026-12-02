/* Cut-offs: one menu picks the year, and each paper shows that year's row only. Without scripts every year shows.
   Loaded before site.js, so a saved or linked row can bring its own year forward as site.js opens it. */
(function () {
  var menu = document.getElementById("cut-year");
  if (!menu) return;
  var rows = Array.prototype.slice.call(document.querySelectorAll("details.cut-row"));

  function yearOf(id) { return id.slice(-4); }
  function show(year) {
    menu.value = year;
    rows.forEach(function (row) {
      var off = yearOf(row.id) !== year;
      row.classList.toggle("year-off", off);
      if (off) row.open = false;
    });
  }

  document.addEventListener("cly:show", function (e) {
    if (rows.some(function (row) { return row.id === e.detail; })) show(yearOf(e.detail));
  });
  menu.addEventListener("change", function () {
    show(menu.value);
    // the address may still name a row of the old year, which a reload would bring back
    if (location.hash) history.replaceState(null, "", location.pathname + location.search);
  });
  show(menu.value);
})();
