$(document).ready(function () {
  // Toggle abstracts and BibTeX.
  $("a.abstract").click(function () {
    const entry = $(this).closest(".publication-entry");
    entry.find(".abstract.hidden").toggleClass("open");
    entry.find(".bibtex.hidden.open").removeClass("open");
  });
  $("a.bibtex").click(function () {
    const entry = $(this).closest(".publication-entry");
    entry.find(".abstract.hidden.open").removeClass("open");
    entry.find(".bibtex.hidden").toggleClass("open");
  });
  $("a").removeClass("waves-effect waves-light");

  // bootstrap-toc
  if ($("#toc-sidebar").length) {
    // remove related publications years from the TOC
    $(".publications h2").each(function () {
      $(this).attr("data-toc-skip", "");
    });
    var navSelector = "#toc-sidebar";
    var $myNav = $(navSelector);
    Toc.init($myNav);
    $("body").scrollspy({
      target: navSelector,
    });
  }

  // trigger popovers
  $('[data-toggle="popover"]').popover({
    trigger: "hover",
  });
});
