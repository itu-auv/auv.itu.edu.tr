(function ($) {
    "use strict";

    // Spinner
    var spinner = function () {
        setTimeout(function () {
            if ($('#spinner').length > 0) {
                $('#spinner').removeClass('show');
            }
        }, 1);
    };
    spinner();
    
    
    // Initiate the wowjs
    new WOW().init();


    // Fixed Navbar
    $(window).scroll(function () {
        if ($(window).width() < 992) {
            if ($(this).scrollTop() > 45) {
                $('.fixed-top').addClass('bg-dark shadow');
            } else {
                $('.fixed-top').removeClass('bg-dark shadow');
            }
        } else {
            if ($(this).scrollTop() > 45) {
                $('.fixed-top').addClass('bg-dark shadow').css('top', -45);
            } else {
                $('.fixed-top').removeClass('bg-dark shadow').css('top', 0);
            }
        }
    });
    
    
    // Back to top button
    $(window).scroll(function () {
        if ($(this).scrollTop() > 300) {
            $('.back-to-top').fadeIn('slow');
        } else {
            $('.back-to-top').fadeOut('slow');
        }
    });
    $('.back-to-top').click(function () {
        $('html, body').animate({scrollTop: 0}, 1500, 'easeInOutExpo');
        return false;
    });


    // Causes progress
    $('.causes-progress').waypoint(function () {
        $('.progress .progress-bar').each(function () {
            $(this).css("width", $(this).attr("aria-valuenow") + '%');
        });
    }, {offset: '80%'});


    // Testimonials carousel
    $(".testimonial-carousel").owlCarousel({
        autoplay: true,
        smartSpeed: 1000,
        center: true,
        dots: false,
        loop: true,
        nav : true,
        navText : [
            '<i class="bi bi-arrow-left"></i>',
            '<i class="bi bi-arrow-right"></i>'
        ],
        responsive: {
            0:{
                items:1
            },
            768:{
                items:2
            }
        }
    });

   

    
})(jQuery);


//make dropdown menus work on mobile
// First tap opens the menu, a quick second tap follows the link.
// On desktop the menus open with CSS :hover, so this code must not touch them there.
var MOBILE_NAV_MAX_WIDTH = 991.98;

function setupMobileDropdown(linkId) {
    const link = document.getElementById(linkId);
    if (!link || !link.nextElementSibling) return;  // page without this menu (e.g. layout.html)
    const dropdownMenu = link.nextElementSibling;
    let tapCount = 0;

    link.addEventListener('click', function(event) {
        if (window.innerWidth > MOBILE_NAV_MAX_WIDTH) return;
        event.preventDefault();
        tapCount++;

        if (tapCount === 1) {
            dropdownMenu.style.display = 'block';
            setTimeout(() => { tapCount = 0; }, 300);  // Reset tap count after 300ms
        } else if (tapCount === 2) {
            window.location.href = link.getAttribute('href');
        }
    });

    document.addEventListener('click', function(event) {
        if (window.innerWidth > MOBILE_NAV_MAX_WIDTH) return;
        if (!link.contains(event.target) && !dropdownMenu.contains(event.target)) {
            dropdownMenu.style.display = '';  // let the CSS hide it again
            tapCount = 0;
        }
    });

    // Remove inline style left over from mobile so the desktop hover CSS keeps working
    window.addEventListener('resize', function() {
        if (window.innerWidth > MOBILE_NAV_MAX_WIDTH) {
            dropdownMenu.style.display = '';
            tapCount = 0;
        }
    });
}

document.addEventListener("DOMContentLoaded", function() {
    setupMobileDropdown('teamLink');
    setupMobileDropdown('vehicleLink');
});
