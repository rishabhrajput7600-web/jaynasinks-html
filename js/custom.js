

jQuery(document).ready(function($){


$(window).scroll(function(){
  if($(this).scrollTop() > 100){
      $('.navbar').addClass('fixed-top')
  } else{
      $('.navbar').removeClass('fixed-top')
  }
});
 
  $('.product-slider').slick({
    slidesToShow: 6,
    slidesToScroll: 1,
    arrows: true,
    dots: false,
    speed: 300,
    infinite: true,
    autoplaySpeed: 5000,
    autoplay: false,
    margin:15,
    prevArrow:'<button type="button" class="slick-prev"><i class="fa fa-angle-right" aria-hidden="true"></i></button>',
    nextArrow:'<button type="button" class="slick-next"><i class="fa fa-angle-left" aria-hidden="true"></i></button>',
   
     responsive: [
   {
    breakpoint: 991,
    settings: {
      slidesToShow: 3,
    }
   },
   {
    breakpoint: 767,
    settings: {
      slidesToShow: 3,
    }
   }
   ]
   });




 


   $('.basin-slider').slick({
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false,
    dots: true,
    speed: 300,
    // infinite: true,
    autoplaySpeed: 5000,
    autoplay: true,
    margin:15,
     responsive: [
   {
    breakpoint: 991,
    settings: {
      slidesToShow: 1,
    }
   },
   {
    breakpoint: 767,
    settings: {
      slidesToShow: 1,
    }
   }
   ]
   });

 

    

 


  $(".logo-slider").slick({
    slidesToShow: 4,
    slidesToScroll: 1,
      arrows: false,
      autoplay: true,
      autoplaySpeed: 0,
      speed: 7000,
      cssEase: "linear",
      pauseOnHover: true,
    responsive: [
        {
          breakpoint: 991,
          settings: {
            slidesToShow: 3,
          }
        },
        {
          breakpoint: 767,
          settings: {
            slidesToShow: 3,
          }
        },
      {
          breakpoint: 414,
          settings: {
            slidesToShow: 2,
          }
        }
      ]
    });


    // $(".gallery-slider").slick({
    //   // autoplay: false,
    //   // autoplaySpeed: 100,
    //   // arrows: false,
    //   // slidesToShow: 4,
    //   // slidesToScroll: 1,
    //   // speed: 3000,
    //   //   cssEase: "linear",
     
    // slidesToShow: 4,
    //   slidesToScroll: 1,
    //     arrows: false,
    //     autoplay: true,
    //     // autoplaySpeed: 100,
    //     // speed: 5000,
    //    margin:15,
    //     variableWidth:true,
    //     pauseOnHover:true,
   
    //     responsive: [
    //       {
    //         breakpoint: 991,
    //         settings: {
    //           slidesToShow: 3,
    //         }
    //       },
    //       {
    //         breakpoint: 767,
    //         settings: {
    //           slidesToShow: 3,
    //         }
    //       },
    //     {
    //         breakpoint: 414,
    //         settings: {
    //           slidesToShow: 2,
    //         }
    //       }
    //     ]
    //   });
     
    

      $('.gallery-slider').slick({
        slidesToShow: 3.5,
        slidesToScroll: 1,
        arrows: true,
        dots: false,
        speed: 300,
        infinite: false,
        autoplaySpeed: 5000,
        autoplay: true,
        // prevArrow:'<button type="button" class="slick-prev"><i class="fa fa-angle-right" aria-hidden="true"></i></button>',
        // nextArrow:'<button type="button" class="slick-next"><i class="fa fa-angle-left" aria-hidden="true"></i></button>',
        prevArrow: $('.prev'),
        nextArrow: $('.next'),
       
         responsive: [
       {
        breakpoint: 1199,
        settings: {
          slidesToShow: 2.5,
        }
       },
       {
        breakpoint: 991,
        settings: {
          slidesToShow: 1.5,
        }
       },
       {
        breakpoint: 767,
        settings: {
          slidesToShow: 1.5,
        }
       }
       ]
       });


 
    

    $('.slick-blog').slick({
      slidesToShow: 3,
      slidesToScroll: 3,
      arrows: false,
      dots: false,
      speed: 300,
      draggable: false,
      autoplaySpeed: 5000,
      autoplay: false,
      margin:15,
      prevArrow:'<button type="button" class="slick-prev"><i class="fa fa-angle-right" aria-hidden="true"></i></button>',
      nextArrow:'<button type="button" class="slick-next"><i class="fa fa-angle-left" aria-hidden="true"></i></button>',
       responsive: [
     {
      breakpoint: 991,
      settings: {
        slidesToShow: 2,
        slidesToScroll: 1,
        draggable: true,
        autoplay: true,
      }
     },
     {
      breakpoint: 767,
      settings: {
        slidesToShow: 1,
        slidesToScroll: 1,
        
      }
     }
     ]
     });
  
  

     $('.sink-slider').slick({
      slidesToShow: 3.5,
      slidesToScroll: 1,
      arrows: true,
      dots: false,
      speed: 300,
      infinite: false,
      autoplaySpeed: 5000,
      autoplay: false,
      margin:15,
      prevArrow:'<button type="button" class="slick-prev"><i class="fa fa-angle-right" aria-hidden="true"></i></button>',
      nextArrow:'<button type="button" class="slick-next"><i class="fa fa-angle-left" aria-hidden="true"></i></button>',
     
       responsive: [
     {
      breakpoint: 1199,
      settings: {
         
        slidesToShow: 2.5,
      }
     },
     {
      breakpoint: 991,
      settings: {
        slidesToShow: 2.5,
      }
     },
     {
      breakpoint: 767,
      settings: {
        slidesToShow: 1,
      }
     }
     ]
     });


     $('.reach-slider').slick({
      slidesToShow: 3.5,
      slidesToScroll: 1,
      arrows: true,
      dots: false,
      speed: 300,
      infinite: false,
      autoplaySpeed: 5000,
      autoplay: true,
      // prevArrow:'<button type="button" class="slick-prev"><i class="fa fa-angle-right" aria-hidden="true"></i></button>',
      // nextArrow:'<button type="button" class="slick-next"><i class="fa fa-angle-left" aria-hidden="true"></i></button>',
      prevArrow: $('.prev'),
      nextArrow: $('.next'),
     
       responsive: [
     {
      breakpoint: 1199,
      settings: {
        slidesToShow: 2.5,
      }
     },
     {
      breakpoint: 991,
      settings: {
        slidesToShow: 1.5,
      }
     },
     {
      breakpoint: 767,
      settings: {
        slidesToShow: 1.5,
      }
     }
     ]
     });


 
 
   
   


   
 


     
      $('.tab-a').click(function(){  
        $(".tab-bowl").removeClass('tab-active');
        $(".tab-bowl[data-id='"+$(this).attr('data-id')+"']").addClass("tab-active");
        $(".tab-a").removeClass('active-a');
        $(this).parent().find(".tab-a").addClass('active-a');
       });



       $('.blog-a').click(function(){  
        $(".tab-blog").removeClass('tab-active');
        $(".tab-blog[data-id='"+$(this).attr('data-id')+"']").addClass("tab-active");
        $(".blog-a").removeClass('active-a');
        $(this).parent().find(".blog-a").addClass('active-a');
       });


       

         
    


       



 
       $(".theme-red").click(function(){
        $(".seo-red-more").toggle(50);
      });


$('#show-search-box').click(function() {
  $("#hidden-search-box").toggle();
});


$(document).ready(function(){
  $(".hamburger").click(function(){
    $(this).toggleClass("is-active");
  });
});


$('.accordion-list > li > .answer').hide();
    $('.accordion-list > li').click(function() {
  if ($(this).hasClass("active")) {
    $(this).removeClass("active").find(".answer").slideUp();
  } else {
    $(".accordion-list > li.active .answer").slideUp();
    $(".accordion-list > li.active").removeClass("active");
    $(this).addClass("active").find(".answer").slideDown();
  }
  return false;
});

 

 

   $('.nav-item span').on('click',function() {
  $(this).parent(".nav-item").siblings().find('.firstblock').removeClass('firstblock');
  $(this).next().toggleClass('firstblock');
  });
 

  

});



document.querySelector('.rightNav-toggle')
.addEventListener('click', function() {
this.classList.toggle('activate');
});


 $slideshow = $('.slick-quartz').slick({
  dots:false,
autoplay:true,
arrows:true,
prevArrow:'<button type="button" class="slick-prev"><i class="fa fa-angle-right" aria-hidden="true"></i></button>',
nextArrow:'<button type="button" class="slick-next"><i class="fa fa-angle-left" aria-hidden="true"></i></button>',
slidesToShow:4,
slidesToScroll:1,
speed: 300,
autoplaySpeed: 5000,
responsive: [
   {
    breakpoint: 1199,
    settings: {
      slidesToShow: 3,
    }
   },
   {
    breakpoint: 991,
    settings: {
      slidesToShow: 3,
    }
   },
   {
    breakpoint: 767,
    settings: {
      slidesToShow: 1.5,
    }
   }
   ]
 


});
$('.quartz-box').click(function() {
  $slideshow.slick('slickGoTo', parseInt($slideshow.slick('slickCurrentSlide'))+1);
});



 

 
 
 
 