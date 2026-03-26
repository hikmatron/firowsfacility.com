(function ($) {
  "use strict";
  // PENDING CODE
  // var nav_offset_top = $('.header_area').height();
  // >= nav_offset_top
  // else {
  //     $(".header_area").removeClass("navbar_fixed");
  // }
  /*-------------------------------------------------------------------------------
	  Navbar 
	-------------------------------------------------------------------------------*/

  //* Navbar Fixed
  function navbarFixed() {
    if ($(".header_area").length) {
      $(window).scroll(function () {
        var scroll = $(window).scrollTop();
        if (scroll > 10) {
          $(".header_area").addClass("navbar_fixed");
        }
      });
    }
  }
  navbarFixed();

  function testimonialSlider() {
    if ($(".testimonial_slider").length) {
      $(".testimonial_slider").owlCarousel({
        loop: true,
        margin: 30,
        items: 2,
        nav: false,
        autoplay: true,
        dots: true,
        smartSpeed: 1500,
        responsiveClass: true,
        responsive: {
          0: {
            items: 1,
          },
          768: {
            items: 2,
          },
        },
      });
    }
  }
  testimonialSlider();

  //------- Mailchimp js --------//

  function mailChimp() {
    $("#mc_embed_signup").find("form").ajaxChimp();
  }
  mailChimp();

  /* ===== Parallax Effect===== */

  function parallaxEffect() {
    $(".bg-parallax").parallax();
  }
  parallaxEffect();

  $("select").niceSelect();
  $("#datetimepicker11,#datetimepicker1").datetimepicker({
    daysOfWeekDisabled: [0, 6],
  });

  /*---------gallery isotope js-----------*/
  function galleryMasonry() {
    if ($("#gallery").length) {
      $("#gallery").imagesLoaded(function () {
        // images have loaded
        // Activate isotope in container
        $("#gallery").isotope({
          itemSelector: ".gallery_item",
          layoutMode: "masonry",
          animationOptions: {
            duration: 750,
            easing: "linear",
          },
        });
      });
    }
  }
  galleryMasonry();

  /*----------------------------------------------------*/
  /*  Simple LightBox js
    /*----------------------------------------------------*/
  $(".imageGallery1 .light").simpleLightbox();

  /*----------------------------------------------------*/
  /*  Google map js
    /*----------------------------------------------------*/

  if ($("#mapBox").length) {
    var $lat = $("#mapBox").data("lat");
    var $lon = $("#mapBox").data("lon");
    var $zoom = $("#mapBox").data("zoom");
    var $marker = $("#mapBox").data("marker");
    var $info = $("#mapBox").data("info");
    var $markerLat = $("#mapBox").data("mlat");
    var $markerLon = $("#mapBox").data("mlon");
    var map = new GMaps({
      el: "#mapBox",
      lat: $lat,
      lng: $lon,
      scrollwheel: false,
      scaleControl: true,
      streetViewControl: false,
      panControl: true,
      disableDoubleClickZoom: true,
      mapTypeControl: false,
      zoom: $zoom,
      styles: [
        {
          featureType: "water",
          elementType: "geometry.fill",
          stylers: [
            {
              color: "#dcdfe6",
            },
          ],
        },
        {
          featureType: "transit",
          stylers: [
            {
              color: "#808080",
            },
            {
              visibility: "off",
            },
          ],
        },
        {
          featureType: "road.highway",
          elementType: "geometry.stroke",
          stylers: [
            {
              visibility: "on",
            },
            {
              color: "#dcdfe6",
            },
          ],
        },
        {
          featureType: "road.highway",
          elementType: "geometry.fill",
          stylers: [
            {
              color: "#ffffff",
            },
          ],
        },
        {
          featureType: "road.local",
          elementType: "geometry.fill",
          stylers: [
            {
              visibility: "on",
            },
            {
              color: "#ffffff",
            },
            {
              weight: 1.8,
            },
          ],
        },
        {
          featureType: "road.local",
          elementType: "geometry.stroke",
          stylers: [
            {
              color: "#d7d7d7",
            },
          ],
        },
        {
          featureType: "poi",
          elementType: "geometry.fill",
          stylers: [
            {
              visibility: "on",
            },
            {
              color: "#ebebeb",
            },
          ],
        },
        {
          featureType: "administrative",
          elementType: "geometry",
          stylers: [
            {
              color: "#a7a7a7",
            },
          ],
        },
        {
          featureType: "road.arterial",
          elementType: "geometry.fill",
          stylers: [
            {
              color: "#ffffff",
            },
          ],
        },
        {
          featureType: "road.arterial",
          elementType: "geometry.fill",
          stylers: [
            {
              color: "#ffffff",
            },
          ],
        },
        {
          featureType: "landscape",
          elementType: "geometry.fill",
          stylers: [
            {
              visibility: "on",
            },
            {
              color: "#efefef",
            },
          ],
        },
        {
          featureType: "road",
          elementType: "labels.text.fill",
          stylers: [
            {
              color: "#696969",
            },
          ],
        },
        {
          featureType: "administrative",
          elementType: "labels.text.fill",
          stylers: [
            {
              visibility: "on",
            },
            {
              color: "#737373",
            },
          ],
        },
        {
          featureType: "poi",
          elementType: "labels.icon",
          stylers: [
            {
              visibility: "off",
            },
          ],
        },
        {
          featureType: "poi",
          elementType: "labels",
          stylers: [
            {
              visibility: "off",
            },
          ],
        },
        {
          featureType: "road.arterial",
          elementType: "geometry.stroke",
          stylers: [
            {
              color: "#d6d6d6",
            },
          ],
        },
        {
          featureType: "road",
          elementType: "labels.icon",
          stylers: [
            {
              visibility: "off",
            },
          ],
        },
        {},
        {
          featureType: "poi",
          elementType: "geometry.fill",
          stylers: [
            {
              color: "#dadada",
            },
          ],
        },
      ],
    });
  }
})(jQuery);

window.addEventListener("load", () => {
  document.querySelector("body").classList.add("loaded");
});

$("#slideshow > img:gt(0)").hide();

setInterval(function () {
  $("#slideshow > img:first")
    .fadeOut(3000)
    .next()
    .fadeIn(3000)
    .end()
    .appendTo("#slideshow");
}, 5000);

// Dropdown Menu
var dropdown = document.querySelectorAll(".dropdowns");
var dropdownArray = Array.prototype.slice.call(dropdown, 0);
dropdownArray.forEach(function (el) {
  var button = el.querySelector('a[data-toggle="dropdowns"]'),
    menu = el.querySelector(".dropdown-menus"),
    arrow = button.querySelector("i.fa-arrow-down");

  window.addEventListener("DOMContentLoaded", () => {
    if (matchMedia("only screen and (min-width: 992px)").matches) {
      menu.classList.add("show");
      arrow.classList.add("open");
    } else if (matchMedia("only screen and (min-width: 480px)").matches) {
      menu.classList.add("hide");
      arrow.classList.add("close");
    }
  });

  button.onclick = function (event) {
    if (matchMedia("only screen and (max-width: 480px)").matches) {
      if (!menu.hasClass("show")) {
        menu.classList.add("show");
        menu.classList.remove("hide");
        arrow.classList.add("open");
        arrow.classList.remove("close");
        event.preventDefault();
      } else {
        menu.classList.remove("show");
        menu.classList.add("hide");
        arrow.classList.remove("open");
        arrow.classList.add("close");
        event.preventDefault();
      }
    }
  };
});

Element.prototype.hasClass = function (className) {
  return (
    this.className &&
    new RegExp("(^|\\s)" + className + "(\\s|$)").test(this.className)
  );
};

/* Whatsapp Chat Widget by www.bloggermix.com */
$(document).on("click", "#send-it", function () {
  var a = document.getElementById("chat-input");
  if ("" != a.value) {
    var b = $("#get-number").text(),
      c = document.getElementById("chat-input").value,
      d = "https://web.whatsapp.com/send",
      e = b,
      f = "&text=" + c;
    if (
      /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
        navigator.userAgent
      )
    )
      var d = "whatsapp://send";
    var g = d + "?phone=+974 77427743" + e + f;
    window.open(g, "_blank");
  }
}),
  $(document).on("click", ".informasi", function () {
    (document.getElementById("get-number").innerHTML = $(this)
      .children(".my-number")
      .text()),
      $(".start-chat,.get-new").addClass("shows").removeClass("hide"),
      $(".home-chat,.head-home").addClass("hide").removeClass("shows"),
      (document.getElementById("get-nama").innerHTML = $(this)
        .children(".info-chat")
        .children(".chat-nama")
        .text()),
      (document.getElementById("get-label").innerHTML = $(this)
        .children(".info-chat")
        .children(".chat-label")
        .text());
  }),
  $(document).on("click", ".close-chat", function () {
    $("#whatsapp-chat").addClass("hide").removeClass("shows");
  }),
  $(document).on("click", ".blantershow-chat", function () {
    $("#whatsapp-chat").addClass("shows").removeClass("hide");
  });

document.getElementById("time").innerHTML = new Date().toLocaleString();

// $(window).on("load", function () {
//   var url = window.location.pathname;
//   var fileName = url.substring(url.lastIndexOf("/") + 1);
//   if (fileName == "cleanology.html") {
//     var clean = "Cleanology";
//   } else if (fileName == "pesticidequard.html") {
//     var clean = "Pesticide Guard";
//   } else if (fileName == "qatarmaidservices.html") {
//     var clean = "QatarMaids Services";
//   } else if (fileName == "firowstech.html") {
//     var clean = "Firows Tech";
//   } else if (fileName == "mepboss.html") {
//     var clean = "MEP Boss";
//   } else if (fileName == "facilities-management.html") {
//     var clean = "Facility Management";
//   }
//   $('[data-toggle="popover"]').popover();
//   $("#onloadpopover").popover({
//     placement: "bottom",
//     html: true,
//     title: `${clean}<a href="javascript:void(0)" class="close" data-dismiss="alert">&times;</a>`,
//     content: `<p >To View More Services Of ${clean}</p>`,
//     trigger: "manual",
//     animation: true,
//   });
//   $("#onloadpopover").popover("show");

//   $(document).on("click", ".popover .close", function () {
//     $(this).parents(".popover").popover("hide");
//   });

//   if (matchMedia("only screen and (max-width: 480px)").matches) {
//     $("#onloadpopover").popover("hide");
//   }
// });

var element = document.documentElement,
  body = document.body,
  scrollTop = "scrollTop",
  scrollHeight = "scrollHeight",
  progress = document.querySelector(".progress-bar"),
  scroll;

document.addEventListener("scroll", function () {
  scroll =
    ((element[scrollTop] || body[scrollTop]) /
      ((element[scrollHeight] || body[scrollHeight]) - element.clientHeight)) *
    100;
  progress.style.setProperty("--scroll", scroll + "%");
});

// var loading = document.getElementsByClassName("ring");
// window.onload = function () {
//   setTimeout(() => {
//     $(loading).hide();
//   }, 5000);
// };

document.addEventListener("DOMContentLoaded", () => {
  function counter(id, start, end, duration) {
    let obj = document.getElementById(id),
      current = start,
      range = end - start,
      increment = end > start ? 1 : -1,
      step = Math.abs(Math.floor(duration / range)),
      timer = setInterval(() => {
        current += increment;
        obj.textContent = current;
        if (current == end) {
          clearInterval(timer);
        }
      }, step);
  }
  counter("count1", 0, 100, 3000);
  counter("count2", 0, 100, 3000);
  counter("count3", 0, 20, 3000);
  counter("count4", 0, 120, 3000);
  counter("count5", 0, 500, 2000);
  counter("count6", 0, 10, 3000);
});
$(document).ready(function () {
  $(".slider-for").slick({
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: true,
    fade: true,
    asNavFor: ".slider-nav",
  });
  $(".slider-nav").slick({
    slidesToShow: 3,
    slidesToScroll: 1,
    asNavFor: ".slider-for",
    dots: true,
    centerMode: true,
    focusOnSelect: true,
  });
});
var sofaCleaning = "AEeVqe267Qw";
var linenChute = "j1E_mCf2l4w";
var sofaCleaningthumb =
  "http://img.youtube.com/vi/" + sofaCleaning + "/maxresdefault.jpg";
document.getElementById("sofacleaning").src = sofaCleaningthumb;
var linenChutethumb =
  "http://img.youtube.com/vi/" + linenChute + "/maxresdefault.jpg";
document.getElementById("linenchute").src = linenChutethumb;
// Load the YouTube Player API asynchronously
var tag = document.createElement("script");
tag.src = "https://www.youtube.com/iframe_api";
var firstScriptTag = document.getElementsByTagName("script")[0];
firstScriptTag.parentNode.insertBefore(tag, firstScriptTag);

// Array to store YouTube players
var players = [];

// YouTube API callback function
function onYouTubeIframeAPIReady() {
  // Create YouTube players
  players.push(
    new YT.Player("ytplayer1", {
      videoId: sofaCleaning, // Replace with the actual YouTube video ID
      playerVars: {
        autoplay: 0, // Change to 1 for autoplay
        controls: 1, // Change to 0 to hide controls
        rel: 0, // Hide related videos at the end of playback
        showinfo: 0, // Hide video title and player actions
        allowfullscreen: 1,
        frameborder: 0,
      },
    })
  );
  players.push(
    new YT.Player("ytplayer2", {
      videoId: linenChute, // Replace with the actual YouTube video ID
      playerVars: {
        autoplay: 0, // Change to 1 for autoplay
        controls: 0, // Change to 0 to hide controls
        rel: 0, // Hide related videos at the end of playback
        showinfo: 0, // Hide video title and player actions
        allowfullscreen: 1,
        frameborder: 0,
      },
    })
  );
}
