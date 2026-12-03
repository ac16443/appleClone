$(function () {
  let mobileView = window.matchMedia("(max-width: 768px)");
  let footer = $(".footer-links-wrapper");
  let columns = footer.children(".col");
  let headers = columns.children("h3");

  function updateFooter() {
    headers.removeClass("expanded");
    headers.next("ul").stop(true, true).css("display", "");
    // if (mobileView.matches) {
    //   columns.css({
    //     flex: "0 0 100%",
    //     width: "100%",
    //     maxWidth: "100%",
    //     marginLeft: "0",
    //     position: "relative", 
    //     cursor: "pointer",
     
    //   });
    // } else {
    //   columns.css({ flex: "", width: "", maxWidth: "", marginLeft: "", position: "", cursor: ""});
    // }
  }

  headers.on("click", function () {
    if (!mobileView.matches) return;
     $(this).next('ul').stop(true,true).slideToggle(200);
     $(this).toggleClass("expanded")
    
  });
  updateFooter();
  mobileView.addEventListener("change", updateFooter);
});
