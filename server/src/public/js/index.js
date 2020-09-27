/* eslint-disable */

$(document).ready(() => {
  // NAVBAR RESIZE FUNCTION
  $(window).scroll(function () {
    const value = $(this).scrollTop();
    if (value > $(window).height() * 1) { $('.navbar-dark').addClass('scrolled'); } else { $('.navbar-dark').removeClass('scrolled'); }
  });

  // HAMBURGER MENU ANIMATION
  $('#hamburger').on('click', function () {
    $(this).toggleClass('open');
  });

  // SMOOTH SCROLLING TO ANCHORS
  $('a[href*=\\#]:not([href=\\#]):not(.control-right, .control-left)').on('click', function () {
    if (location.pathname.replace(/^\//, '') === this.pathname.replace(/^\//, '') && location.hostname === this.hostname) {
      let target = $(this.hash);
      target = target.length ? target : $(`[name=${this.hash.slice(1)}]`);
      if (target.length) {
        $('html,body').animate({
          scrollTop: target.offset().top - 100,
        }, 1000);
        return false;
      }
    }
  });

  // LAZY LOADING IMAGES
  const bLazy = new Blazy();

  // VIDEO LIGHTBOX
  $('.js-video-button').modalVideo();

  // FEATURE CARD ANIMATION
  $('.feature-card').on({
    mouseenter() {
      // stuff to do on mouse enter
      $(this).addClass('card-active');
    },
    mouseleave() {
      // stuff to do on mouse leave
      $(this).removeClass('card-active');
    },
  });

  // ANIMATIONS
  const $animation_elements = $('.animation-element');
  const $window = $(window);

  function check_if_in_view() {
    const window_height = $window.height();
    const window_top_position = $window.scrollTop();
    const window_bottom_position = (window_top_position + window_height);

    $.each($animation_elements, function () {
      const $element = $(this);
      const element_height = $element.outerHeight();
      const element_top_position = $element.offset().top + 150;
      const element_bottom_position = (element_top_position + element_height);

      // check to see if this current container is within viewport
      if ((element_bottom_position >= window_top_position)
            && (element_top_position <= window_bottom_position)) {
        $element.addClass('in-view');
      }
    });
  }
  $window.on('scroll resize', check_if_in_view);
  $window.trigger('scroll');

  // LIGHTBOX OPTIONS
  lightbox.option({
    resizeDuration: 300,
    imageFadeDuration: 300,
    wrapAround: true,
  });

  // CONTACT SIGNUP SCRIPTS
  $('#contact').validator().on('submit', (event) => {
    if (!event.isDefaultPrevented()) {
      event.preventDefault();
      submitMessage();
    }
  });

  function submitMessage() {
    const data = {
      name: $('#name').val(),
      email: $('#email').val(),
      message: $('#message').val(),
      recaptcha: $('#g-recaptcha-response').val(),
    };

    $.post('/contact', data)
      .then(() => {
          signupSuccess();
      })
      .fail((data) => {
        let message = 'Sorry! It seems that our mail server is not responding. Please try again later!';
        if (data.reponseText === 'invalid captcha') {
          message = 'Please complete the reCaptcha verification.';
        }
        signupMSG(false, message);
      });
  }

  function signupSuccess() {
    $('#contact')[0].reset();
    signupMSG(true, 'Your message has been sent! We will be in touch soon.');
  }

  function signupMSG(valid, msg) {
    if (valid) {
      var msgClasses = 'h3 text-center tada animated text-success';
    } else {
      var msgClasses = 'h3 text-center text-danger';
    }
    $('#msgSignup').removeClass().addClass(msgClasses).text(msg);
  }
});
// window.onload = function () {
//   // HIDE LOADING SCREEN WHEN PAGE IS LOADED
//   $('#progress').animate({ width: '100%' }, 300, () => {
//     $('#loader-wrapper').addClass('loaded');
//   });
// };
