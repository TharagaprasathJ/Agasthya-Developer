  var galleryThumbs = new Swiper('.gallery-thumbs', {
	effect: 'coverflow',
	grabCursor: true,
	centeredSlides: true,
	slidesPerView: '2',
	// coverflowEffect: {
	//   rotate: 50,
	//   stretch: 0,
	//   depth: 100,
	//   modifier: 1,
	//   slideShadows : true,
	// },
	
	coverflowEffect: {
        rotate: 0,
        stretch: 0,
        depth: 50,
        modifier: 6,
        slideShadows : false,
	  },
	  
  });
  
  
var galleryTop = new Swiper('.swiper-container.testimonial', {
	speed: 400,
	spaceBetween: 50,
	autoplay: {
	  delay: 3000,
	  disableOnInteraction: false,
	},
	direction: 'vertical',
	pagination: {
	  clickable: true,
	  el: '.swiper-pagination',
	  type: 'bullets',
	},
	thumbs: {
		swiper: galleryThumbs
	  }
  });







  function initialize() {
  var mapOptions = {
    center: new google.maps.LatLng(28.1823295, -82.352912),
    zoom: 9,
    mapTypeId: google.maps.MapTypeId.HYBRID,
    scrollwheel: false,
    draggable: false,
    panControl: true,
    zoomControl: true,
    mapTypeControl: true,
    scaleControl: true,
    streetViewControl: true,
    overviewMapControl: true,
    rotateControl: true,
  };
  var map = new google.maps.Map(document.getElementById("map-canvas"), mapOptions);
}
google.maps.event.addDomListener(window, 'load', initialize);

  
















document.addEventListener('DOMContentLoaded', () => {
    const gallery = document.querySelector('.anbu-avenue-gallery-full .gallery-images');
    let scrollSpeed = 0.5; // Adjust this value to change the speed
    let scrollInterval;

    function startScroll() {
        scrollInterval = setInterval(() => {
            gallery.scrollLeft += scrollSpeed;
            if (gallery.scrollLeft + gallery.clientWidth >= gallery.scrollWidth) {
                gallery.scrollLeft = 0; // Reset to the beginning when it reaches the end
            }
        }, 10); // Adjust interval for smoother or faster updates
    }

    function stopScroll() {
        clearInterval(scrollInterval);
    }

    // Start auto-scroll on page load
    startScroll();

    // Pause scroll on hover
    gallery.addEventListener('mouseenter', stopScroll);
    gallery.addEventListener('mouseleave', startScroll);
});






// script.js
let slideIndex = 1;
showSlides(slideIndex);

// Next/previous controls
function plusSlides(n) {
  showSlides(slideIndex += n);
}

// Thumbnail image controls
function currentSlide(n) {
  showSlides(slideIndex = n);
}

function showSlides(n) {
  let i;
  let slides = document.getElementsByClassName("carousel-slide");
  let dots = document.getElementsByClassName("dot");
  if (n > slides.length) {slideIndex = 1}
  if (n < 1) {slideIndex = slides.length}
  for (i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";
  }
  for (i = 0; i < dots.length; i++) {
    dots[i].className = dots[i].className.replace(" active", "");
  }
  slides[slideIndex-1].style.display = "block";
  dots[slideIndex-1].className += " active";
}










// script.js
const sliderContainer = document.querySelector('.slider-container');
const sliderInput = document.querySelector('.slider-input');
const beforeImage = document.querySelector('.image.before');
const sliderButton = document.querySelector('.slider-button');

function updateSlider(value) {
    // Update the width of the before image
    beforeImage.style.width = `${value}%`;

    // Update the position of the slider button
    const buttonOffset = sliderButton.offsetWidth / 2;
    sliderButton.style.left = `calc(${value}% - ${buttonOffset}px)`;
}

// Set initial position
updateSlider(sliderInput.value);

// Listen for input changes to update the slider
sliderInput.addEventListener('input', (event) => {
    const value = event.target.value;
    updateSlider(value);
});
























                                                       // video


