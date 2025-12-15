// AOS

//gnb 메뉴관련
$(function(){

    $(".gnb_menu").mouseleave(function(){
        $(".h_back_clr").css({background: "none", transition: ".2s"})
        
        $("#header .header_bar .main_lg").removeClass('active');
        $(".gnb_menu").stop().slideUp("fast");
        $(".gnb > li").removeClass('active');
        $(".gnb_btn2 > a").css({borderBottom: "none"});
        $(".gnb_btn1 > a").css({borderBottom: "none"});
        $(".gnb_btn3 > a").css({borderBottom: "none"});
        $(".gnb_btn4 > a").css({borderBottom: "none"});
        $(".gnb_btn5 > a").css({borderBottom: "none"});
        $('.src_icon1').removeClass('active');
        $('.m_menu_icon').removeClass('active');
        

    })

    

    $("#header .header_bar .main_lg").mouseover(function(){
        $(".gnb_menu").stop().slideUp("fast");
        $(".gnb > li").removeClass('active');
        $(".h_back_clr").css({background: "none", transition: ".1s", borderBottom: "none"})
        $("#header .header_bar .main_lg").removeClass('active');
        $(".gnb_btn2 > a").css({borderBottom: "none"});
        $(".gnb_btn1 > a").css({borderBottom: "none"});
        $(".gnb_btn3 > a").css({borderBottom: "none"});
        $(".gnb_btn4 > a").css({borderBottom: "none"});
        $(".gnb_btn5 > a").css({borderBottom: "none"});
    });

    $(".gnb").mouseover(function(){
        $(".gnb > li").addClass('active');
        $(".gnb_menu").stop().slideDown("fast");
        $(".h_back_clr").css({background: "rgba(239,230,239,.8)", transition: ".2s"});
        $("#header .header_bar .main_lg").addClass('active');
        $('.src_icon1').addClass('active');
        $('.m_menu_icon').addClass('active');
    });

    $(".gnb li a").click(function(){
        $(".gnb > li").addClass('active');
        $(".gnb_menu").stop().slideDown("fast");
        $(".h_back_clr").css({background: "rgba(239,230,239,.8)", transition: ".2s"});
        $("#header .header_bar .main_lg").addClass('active');
    });
    
    $(".gnb_btn1 > a").click(function(){
       if($(".gnb_btn1 > a").hasClass('active')){
        $(".gnb_btn1 > a").removeClass('active');
        $(".gnb_menu").stop().slideUp("fast");
        $(".h_back_clr").css({background: "none", transition: "1s"});
        $("#header .header_bar .main_lg").removeClass('active');
        $(".gnb_btn1 > a").css({borderBottom: "none"});
        $(".gnb > li").removeClass('active');
        $('.src_icon1').removeClass('active');
        $('.m_menu_icon').removeClass('active');
       } else {
        $(".gnb_btn1 > a").addClass('active');
        $(".gnb > li").addClass('active');
        $(".gnb_menu").stop().slideDown("fast");
        $(".h_back_clr").css({background: "rgba(239,230,239,.8)", transition: ".2s"});
        $("#header .header_bar .main_lg").addClass('active');
        $(".gnb_btn1 > a").css({borderBottom: "3px solid #333"});
        $(".gnb > li").addClass('active');
        $('.src_icon1').addClass('active');
        $('.m_menu_icon').addClass('active');
       }
       
    });

    $(".gnb_btn2 > a").click(function(){
       if($(".gnb_btn2 > a").hasClass('active')){
        $(".gnb_btn2 > a").removeClass('active');
        $(".gnb_menu").stop().slideUp("fast");
        $(".h_back_clr").css({background: "none", transition: "1s"});
        $("#header .header_bar .main_lg").removeClass('active');
        $(".gnb_btn2 > a").css({borderBottom: "none"});
        $(".gnb > li").removeClass('active');
        $('.src_icon1').removeClass('active');
        $('.m_menu_icon').removeClass('active');
       } else {
        $(".gnb_btn2 > a").addClass('active');
        $(".gnb > li").addClass('active');
        $(".gnb_menu").stop().slideDown("fast");
        $(".h_back_clr").css({background: "rgba(239,230,239,.8)", transition: ".2s"});
        $("#header .header_bar .main_lg").addClass('active');
        $(".gnb_btn2 > a").css({borderBottom: "3px solid #333"});
        $(".gnb > li").addClass('active');
        $('.src_icon1').addClass('active');
        $('.m_menu_icon').addClass('active');
       }
       
    });

    $(".gnb_btn3 > a").click(function(){
       if($(".gnb_btn3 > a").hasClass('active')){
        $(".gnb_btn3 > a").removeClass('active');
        $(".gnb_menu").stop().slideUp("fast");
        $(".h_back_clr").css({background: "none", transition: "1s"});
        $("#header .header_bar .main_lg").removeClass('active');
        $(".gnb_btn3 > a").css({borderBottom: "none"});
        $(".gnb > li").removeClass('active');
        $('.src_icon1').removeClass('active');
        $('.m_menu_icon').removeClass('active');
       } else {
        $(".gnb_btn3 > a").addClass('active');
        $(".gnb > li").addClass('active');
        $(".gnb_menu").stop().slideDown("fast");
        $(".h_back_clr").css({background: "rgba(239,230,239,.8)", transition: ".2s"});
        $("#header .header_bar .main_lg").addClass('active');
        $(".gnb_btn3 > a").css({borderBottom: "3px solid #333"});
        $(".gnb > li").addClass('active');
        $('.src_icon1').addClass('active');
        $('.m_menu_icon').addClass('active');
       }
       
    });

    $(".gnb_btn4 > a").click(function(){
       if($(".gnb_btn4 > a").hasClass('active')){
        $(".gnb_btn4 > a").removeClass('active');
        $(".gnb_menu").stop().slideUp("fast");
        $(".h_back_clr").css({background: "none", transition: "1s"});
        $("#header .header_bar .main_lg").removeClass('active');
        $(".gnb_btn4 > a").css({borderBottom: "none"});
        $(".gnb > li").removeClass('active');
        $('.src_icon1').removeClass('active');
        $('.m_menu_icon').removeClass('active');
       } else {
        $(".gnb_btn4 > a").addClass('active');
        $(".gnb > li").addClass('active');
        $(".gnb_menu").stop().slideDown("fast");
        $(".h_back_clr").css({background: "rgba(239,230,239,.8)", transition: ".2s"});
        $("#header .header_bar .main_lg").addClass('active');
        $(".gnb_btn4 > a").css({borderBottom: "3px solid #333"});
        $(".gnb > li").addClass('active');
        $('.src_icon1').addClass('active');
        $('.m_menu_icon').addClass('active');
       }
       
    });

    $(".gnb_btn5 > a").click(function(){
       if($(".gnb_btn5 > a").hasClass('active')){
        $(".gnb_btn5 > a").removeClass('active');
        $(".gnb_menu").stop().slideUp("fast");
        $(".h_back_clr").css({background: "none", transition: "1s"});
        $("#header .header_bar .main_lg").removeClass('active');
        $(".gnb_btn5 > a").css({borderBottom: "none"});
        $(".gnb > li").removeClass('active');
        $('.src_icon1').removeClass('active');
        $('.m_menu_icon').removeClass('active');
       } else {
        $(".gnb_btn5 > a").addClass('active');
        $(".gnb > li").addClass('active');
        $(".gnb_menu").stop().slideDown("fast");
        $(".h_back_clr").css({background: "rgba(239,230,239,.8)", transition: ".2s"});
        $("#header .header_bar .main_lg").addClass('active');
        $(".gnb_btn5 > a").css({borderBottom: "3px solid #333"});
        $(".gnb > li").addClass('active');
        $('.src_icon1').addClass('active');
        $('.m_menu_icon').addClass('active');
       }
       
    });


    $(".m_gnb").mouseover(function(){
        $(".gnb_menu").stop().slideUp("fast");
        $(".gnb > li").removeClass('active');
        $(".h_back_clr").css({background: "none", transition: ".1s", borderBottom: "none"})
        $("#header .header_bar .main_lg").removeClass('active');
        
        $(".gnb_btn2 > a").css({borderBottom: "none"});
        $(".gnb_btn1 > a").css({borderBottom: "none"});
        $(".gnb_btn3 > a").css({borderBottom: "none"});
        $(".gnb_btn4 > a").css({borderBottom: "none"});
        $(".gnb_btn5 > a").css({borderBottom: "none"});
    });

    

    $(".gnb_btn1").mouseover(function(){
        $(".menu_name1").show();
        $(".menu_name2").hide();
        $(".menu_name3").hide();
        $(".menu_name4").hide();
        $(".menu_name5").hide();
        
        $(".menu1").show();
        $(".menu2").hide();
        $(".menu3").hide();
        $(".menu4").hide();
        $(".menu5").hide();

        $(".gnb_btn1 > a").css({borderBottom: "3px solid #333"});
        $(".gnb_btn2 > a").css({borderBottom: "none"});
        $(".gnb_btn3 > a").css({borderBottom: "none"});
        $(".gnb_btn4 > a").css({borderBottom: "none"});
        $(".gnb_btn5 > a").css({borderBottom: "none"});

        
    });

  
    
    $(".gnb_btn2").mouseover(function(){
        $(".menu_name1").hide();
        $(".menu_name2").show();
        $(".menu_name3").hide();
        $(".menu_name4").hide();
        $(".menu_name5").hide()

        $(".menu1").hide();
        $(".menu2").show();
        $(".menu3").hide();
        $(".menu4").hide();
        $(".menu5").hide();

        $(".gnb_btn2 > a").css({borderBottom: "3px solid #333"});
        $(".gnb_btn1 > a").css({borderBottom: "none"});
        $(".gnb_btn3 > a").css({borderBottom: "none"});
        $(".gnb_btn4 > a").css({borderBottom: "none"});
        $(".gnb_btn5 > a").css({borderBottom: "none"});
    });

    $(".gnb_btn3").mouseover(function(){
        $(".menu_name1").hide();
        $(".menu_name2").hide();
        $(".menu_name3").show();
        $(".menu_name4").hide();
        $(".menu_name5").hide();

        $(".menu1").hide();
        $(".menu2").hide();
        $(".menu3").show();
        $(".menu4").hide();
        $(".menu5").hide();

        $(".gnb_btn3 > a").css({borderBottom: "3px solid #333"});
        $(".gnb_btn1 > a").css({borderBottom: "none"});
        $(".gnb_btn2 > a").css({borderBottom: "none"});
        $(".gnb_btn4 > a").css({borderBottom: "none"});
        $(".gnb_btn5 > a").css({borderBottom: "none"});
    });

    $(".gnb_btn4").mouseover(function(){
        $(".menu_name1").hide();
        $(".menu_name2").hide();
        $(".menu_name3").hide();
        $(".menu_name4").show();
        $(".menu_name5").hide();

        $(".menu1").hide();
        $(".menu2").hide();
        $(".menu3").hide();
        $(".menu4").show();
        $(".menu5").hide();

        $(".gnb_btn4 > a").css({borderBottom: "3px solid #333"});
        $(".gnb_btn1 > a").css({borderBottom: "none"});
        $(".gnb_btn2 > a").css({borderBottom: "none"});
        $(".gnb_btn3 > a").css({borderBottom: "none"});
        $(".gnb_btn5 > a").css({borderBottom: "none"});
    });
    
     $(".gnb_btn5").mouseover(function(){
        $(".menu_name1").hide();
        $(".menu_name2").hide();
        $(".menu_name3").hide();
        $(".menu_name4").hide();
        $(".menu_name5").show();

        $(".menu1").hide();
        $(".menu2").hide();
        $(".menu3").hide();
        $(".menu4").hide();
        $(".menu5").show();

        $(".gnb_btn5 > a").css({borderBottom: "3px solid #333"});
        $(".gnb_btn1 > a").css({borderBottom: "none"});
        $(".gnb_btn2 > a").css({borderBottom: "none"});
        $(".gnb_btn3 > a").css({borderBottom: "none"});
        $(".gnb_btn4 > a").css({borderBottom: "none"});
    });
    
});
//서브메뉴 관련
$(function(){
    $(".m_menu_icon").click(function(){
            $("#sub_menu").addClass('dis_block')
            $("#sub_menu .sub_body").addClass('sub_body_act')
            $("#sub_menu .sub_body .text_body .menu_btn5").removeClass('active');
            $("#sub_menu .sub_body .text_body .menu_btn2").removeClass('active');
            $("#sub_menu .sub_body .text_body .menu_btn3").removeClass('active');
            $("#sub_menu .sub_body .text_body .menu_btn4").removeClass('active');
            $("#sub_menu .sub_body .text_body .menu_btn1").removeClass('active');

            $("#sub_menu .sub_body .text_body .sub_menu1").hide();
            $("#sub_menu .sub_body .text_body .sub_menu2").hide();
            $("#sub_menu .sub_body .text_body .sub_menu3").hide();
            $("#sub_menu .sub_body .text_body .sub_menu4").hide();
            $("#sub_menu .sub_body .text_body .sub_menu5").hide();
        });


        $(".close_icon").click(function(){
            $("#sub_menu").removeClass('dis_block')
            $("#sub_menu .sub_body").removeClass('sub_body_act')


        });

        $(".sub_body").mouseleave(function(){
            $("#sub_menu").removeClass('dis_block')
            $("#sub_menu .sub_body").removeClass('sub_body_act')
            $('#sub_menu .sub_body .close_box .search_box form').removeClass('active');
            $('#sub_menu .sub_body .close_box .search_box .sub_s_ip').removeClass('active');
                
        });

        $("#sub_menu .sub_body .text_body .menu_btn1 a").click(function(){

            if($("#sub_menu .sub_body .text_body .menu_btn1").hasClass('active')){
                $("#sub_menu .sub_body .text_body .menu_btn1").removeClass('active');
                $("#sub_menu .sub_body .text_body .sub_menu1").stop().slideUp('fast');
            } else {$("#sub_menu .sub_body .text_body .menu_btn1").addClass('active');
                $("#sub_menu .sub_body .text_body .sub_menu1").stop().slideDown('fast');
            };

            
            $("#sub_menu .sub_body .text_body .menu_btn2").removeClass('active');
            $("#sub_menu .sub_body .text_body .menu_btn3").removeClass('active');
            $("#sub_menu .sub_body .text_body .menu_btn4").removeClass('active');
            $("#sub_menu .sub_body .text_body .menu_btn5").removeClass('active');

            $("#sub_menu .sub_body .text_body .sub_menu2").stop().slideUp('fast');
            $("#sub_menu .sub_body .text_body .sub_menu3").stop().slideUp('fast');
            $("#sub_menu .sub_body .text_body .sub_menu4").stop().slideUp('fast');
            $("#sub_menu .sub_body .text_body .sub_menu5").stop().slideUp('fast');
        });
        $("#sub_menu .sub_body .text_body .menu_btn2 a").click(function(){
            if($("#sub_menu .sub_body .text_body .menu_btn2").hasClass('active')){
                $("#sub_menu .sub_body .text_body .menu_btn2").removeClass('active');
                $("#sub_menu .sub_body .text_body .sub_menu2").stop().slideUp('fast');
            } else {$("#sub_menu .sub_body .text_body .menu_btn2").addClass('active');
                $("#sub_menu .sub_body .text_body .sub_menu2").stop().slideDown('fast');
            };
            
            $("#sub_menu .sub_body .text_body .menu_btn1").removeClass('active');
            $("#sub_menu .sub_body .text_body .menu_btn3").removeClass('active');
            $("#sub_menu .sub_body .text_body .menu_btn4").removeClass('active');
            $("#sub_menu .sub_body .text_body .menu_btn5").removeClass('active');

            $("#sub_menu .sub_body .text_body .sub_menu1").stop().slideUp('fast');
            $("#sub_menu .sub_body .text_body .sub_menu3").stop().slideUp('fast');
            $("#sub_menu .sub_body .text_body .sub_menu4").stop().slideUp('fast');
            $("#sub_menu .sub_body .text_body .sub_menu5").stop().slideUp('fast');
        });
        $("#sub_menu .sub_body .text_body .menu_btn3 a").click(function(){
            if($("#sub_menu .sub_body .text_body .menu_btn3").hasClass('active')){
                $("#sub_menu .sub_body .text_body .menu_btn3").removeClass('active');
                $("#sub_menu .sub_body .text_body .sub_menu3").stop().slideUp('fast');
            } else {$("#sub_menu .sub_body .text_body .menu_btn3").addClass('active');
                $("#sub_menu .sub_body .text_body .sub_menu3").stop().slideDown('fast');
            };
            $("#sub_menu .sub_body .text_body .menu_btn2").removeClass('active');
            $("#sub_menu .sub_body .text_body .menu_btn1").removeClass('active');
            $("#sub_menu .sub_body .text_body .menu_btn4").removeClass('active');
            $("#sub_menu .sub_body .text_body .menu_btn5").removeClass('active');

            $("#sub_menu .sub_body .text_body .sub_menu2").stop().slideUp('fast');
            $("#sub_menu .sub_body .text_body .sub_menu1").stop().slideUp('fast');
            $("#sub_menu .sub_body .text_body .sub_menu4").stop().slideUp('fast');
            $("#sub_menu .sub_body .text_body .sub_menu5").stop().slideUp('fast');
        });
        $("#sub_menu .sub_body .text_body .menu_btn4 a").click(function(){
            if($("#sub_menu .sub_body .text_body .menu_btn4").hasClass('active')){
                $("#sub_menu .sub_body .text_body .menu_btn4").removeClass('active');
                $("#sub_menu .sub_body .text_body .sub_menu4").stop().slideUp('fast');
            } else {$("#sub_menu .sub_body .text_body .menu_btn4").addClass('active');
                $("#sub_menu .sub_body .text_body .sub_menu4").stop().slideDown('fast');
            };

            $("#sub_menu .sub_body .text_body .menu_btn2").removeClass('active');
            $("#sub_menu .sub_body .text_body .menu_btn3").removeClass('active');
            $("#sub_menu .sub_body .text_body .menu_btn1").removeClass('active');
            $("#sub_menu .sub_body .text_body .menu_btn5").removeClass('active');

            $("#sub_menu .sub_body .text_body .sub_menu2").stop().slideUp('fast');
            $("#sub_menu .sub_body .text_body .sub_menu3").stop().slideUp('fast');
            $("#sub_menu .sub_body .text_body .sub_menu1").stop().slideUp('fast');
            $("#sub_menu .sub_body .text_body .sub_menu5").stop().slideUp('fast');
        });
        $("#sub_menu .sub_body .text_body .menu_btn5 a").click(function(){
            if($("#sub_menu .sub_body .text_body .menu_btn5").hasClass('active')){
                $("#sub_menu .sub_body .text_body .menu_btn5").removeClass('active');
                $("#sub_menu .sub_body .text_body .sub_menu5").stop().slideUp('fast');
            } else {$("#sub_menu .sub_body .text_body .menu_btn5").addClass('active');
                $("#sub_menu .sub_body .text_body .sub_menu5").stop().slideDown('fast');
            };
            $("#sub_menu .sub_body .text_body .menu_btn2").removeClass('active');
            $("#sub_menu .sub_body .text_body .menu_btn3").removeClass('active');
            $("#sub_menu .sub_body .text_body .menu_btn4").removeClass('active');
            $("#sub_menu .sub_body .text_body .menu_btn1").removeClass('active');

            $("#sub_menu .sub_body .text_body .sub_menu2").stop().slideUp('fast');
            $("#sub_menu .sub_body .text_body .sub_menu3").stop().slideUp('fast');
            $("#sub_menu .sub_body .text_body .sub_menu4").stop().slideUp('fast');
            $("#sub_menu .sub_body .text_body .sub_menu1").stop().slideUp('fast');
        });


        $('#sub_menu .sub_body .close_box .search_box .sub_search').click(function(){
            if($('#sub_menu .sub_body .close_box .search_box form').hasClass('active')){
                $('#sub_menu .sub_body .close_box .search_box .sub_search').removeClass('active');
                $('#sub_menu .sub_body .close_box .search_box form').removeClass('active');
                $('#sub_menu .sub_body .close_box .search_box .sub_s_ip').removeClass('active');
                
            }else {
                $('#sub_menu .sub_body .close_box .search_box .sub_search').addClass('active');
                $('#sub_menu .sub_body .close_box .search_box form').addClass('active');
                $('#sub_menu .sub_body .close_box .search_box .sub_s_ip').addClass('active');
                
            };
        })
    });


//검색 버튼 관련
$(function(){
    $(".src_icon1").click(function(){
        $(".src_icon1").hide().css({})
        $(".src_icon2").show()
        $(".search_ic1").addClass('active')
        $(".srch_input").addClass('active')
        /*$(".search_ic1").css({width: "200px", trasition: ".3s"})
        $(".srch_input").css({left: "0%", trasition: ".3s"})*/

    })

    $(".src_icon2").click(function(){
        $(".src_icon1").show()
        $(".src_icon2").hide()
        $(".search_ic1").removeClass('active')
        $(".srch_input").removeClass('active')
    })

    $(".gnb").mouseover(function(){
        $(".src_icon1").show()
        $(".src_icon2").hide()
        $(".search_ic1").removeClass('active')
        $(".srch_input").removeClass('active')

    })

})

$(document).ready(function(){
    let $triggers = $('.scroll_trigger');

        $(window).on('scroll',function(){
            let scrollTop = $(this).scrollTop();


            $triggers.each(function(){
                let $el = $(this);
                let triggerPoint = $el.offset().top - ($el.data('offset') || 500);

                if(scrollTop > triggerPoint) {
                    $el.addClass('active');
                }
            });

    });
    
});


$(window).resize(function(){
    if($(window).width() < 1050){
        $("#header .gnb_menu").stop().slideUp()
        $("#header .header_bar .main_lg").removeClass('active');
        $(".gnb > li").removeClass('active');
        $(".h_back_clr").css({background: "none", transition: "1s"});
        $(".gnb_btn2 > a").css({borderBottom: "none"});
        $(".gnb_btn1 > a").css({borderBottom: "none"});
        $(".gnb_btn3 > a").css({borderBottom: "none"});
        $(".gnb_btn4 > a").css({borderBottom: "none"});
        $(".gnb_btn5 > a").css({borderBottom: "none"});
    }else {

    }
});
    
$(function(){
            $(window).scroll(function(){
                if($(this).scrollTop()>400){
                    $("#mov_btn").fadeIn()
                }else{
                    $("#mov_btn").fadeOut()
                }
            });
            $("#mov_btn").on("click",function(){
                        $("html, body").animate({scrollTop: 0}, 600);
                        return false;
                    });
        });



/*$(function(){
    $(".sub_text_box1 > h2 > a").click(function(){
        $(".sub_menu1").stop().slideDown("fast")
        $(".sub_menu2").stop().slideUp("fast")
        $(".sub_menu3").stop().slideUp("fast")
        $(".sub_menu4").stop().slideUp("fast")
        $(".sub_menu5").stop().slideUp("fast")
    });

    $(".sub_text_box2 > h2 > a").click(function(){
        $(".sub_menu2").stop().slideDown("fast")
        $(".sub_menu1").stop().slideUp("fast")
        $(".sub_menu3").stop().slideUp("fast")
        $(".sub_menu4").stop().slideUp("fast")
        $(".sub_menu5").stop().slideUp("fast")
    });

    $(".sub_text_box3 > h2 > a").click(function(){
        $(".sub_menu3").stop().slideDown("fast")
        $(".sub_menu1").stop().slideUp("fast")
        $(".sub_menu2").stop().slideUp("fast")
        $(".sub_menu4").stop().slideUp("fast")
        $(".sub_menu5").stop().slideUp("fast")
    });

    $(".sub_text_box4 > h2 > a").click(function(){
        $(".sub_menu4").stop().slideDown("fast")
        $(".sub_menu1").stop().slideUp("fast")
        $(".sub_menu2").stop().slideUp("fast")
        $(".sub_menu3").stop().slideUp("fast")
        $(".sub_menu5").stop().slideUp("fast")
    });

    $(".sub_text_box5 > h2 > a").click(function(){
        $(".sub_menu5").stop().slideDown("fast")
        $(".sub_menu1").stop().slideUp("fast")
        $(".sub_menu2").stop().slideUp("fast")
        $(".sub_menu3").stop().slideUp("fast")
        $(".sub_menu4").stop().slideUp("fast")
    });
})*/


/*
const menuBtn = document.querySelector(".m_menu_icon")
const subPage = document.querySelector(".sub_body")

    menuBtn.addEventListener("click",function(){
    subPage.classList.add("sub_body_act")
})*/


/*let gnb_btn1=document.querySelector(".gnb_btn1");
let gnb_btn2=document.querySelector(".gnb_btn2");
let gnb_btn3=document.querySelector(".gnb_btn3");
let gnb_btn4=document.querySelector(".gnb_btn4");
let gnb_btn5=document.querySelector(".gnb_btn5");

gnb_btn1.onclick*/


/*
$(function(){
    $(".mainmenu > li").mouseover(function(){
        $(".submenu, .sub_back").stop().slideDown("fast");
    });
    $(".mainmenu > li").mouseleave(function(){
        $(".submenu, .sub_back").stop().slideUp("fast");
    });

    $("#noticeBtn").click(function(){
        $("#notice").show();
        $("#noticeBtn").css({color:"#333",  background:"#00c73c"});
        $("#gallery").hide()
        $("#galleryBtn").css({color:"#333", background:"#ccc"});
    })

    $("#galleryBtn").click(function(){
        $("#gallery").show();
        $("#galleryBtn").css({color:"#333", background:"#00c73c"});
        $("#notice").hide()
        $("#noticeBtn").css({color:"#333",background:"#ccc"} );
    })

    $(".onClick").click(function(){
        $(".modal").show()
    })

    $(".modal_btn").click(function(){
        $(".modal").hide()
    })
});
*/  
