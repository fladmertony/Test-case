import './style.scss'

import $ from 'jquery';
import 'slick-carousel/slick/slick.min.js';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';

$(document).ready(function() {
  $('.slider').slick({
    dots: true,
    speed: 500,
    infinite: true,
    slidesToScroll: 1,
    slidesToShow: 1,
  });
});

$(document).ready(function() {
  $('.products').slick({
    dots: false,
    speed: 400,
    infinite: true,
    slidesToScroll: 1,
    slidesToShow: 4,
    touchMove: false,
  });
});