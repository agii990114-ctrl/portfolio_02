//네비 관련
$(function(){

    $(".gnb_menu").mouseleave(function(){
        
        $("#header .header_bar .m_gnb li .m_menu_icon").removeClass('active');
        $('#header .header_bar .gnb li a').removeClass('active')
        $("#header .header_bar .m_gnb .search_ic1  .src_icon1").removeClass('active');
       
    })

    $(".gnb").mouseenter(function(){
        $("#header .header_bar .m_gnb li .m_menu_icon").addClass('active');
        $('#header .header_bar .gnb li a').addClass('active')
        $("#header .header_bar .m_gnb .search_ic1  .src_icon1").addClass('active');
    });

    $(".m_gnb").mouseover(function(){
        $(".header_bar").css({background: "none", transition: ".1s", borderBottom: "none"});
        $("#header .header_bar .m_gnb li .m_menu_icon").removeClass('active');
        $('#header .header_bar .gnb li a').removeClass('active')
        $("#header .header_bar .m_gnb .search_ic1  .src_icon1").removeClass('active');
    });

    $("#header .header_bar .main_lg").mouseover(function(){
        $(".header_bar").css({background: "none", transition: ".1s", borderBottom: "none"});
        $("#header .header_bar .m_gnb li .m_menu_icon").removeClass('active');
        $('#header .header_bar .gnb li a').removeClass('active')
        $("#header .header_bar .m_gnb .search_ic1  .src_icon1").removeClass('active');
    });
});

//서브3 색션3 버튼
$(function(){
    $("#sub3 #container2 .cont3_body").show()
    $("#sub3 #container2 .cont3_body2").hide()

    $("#sub3 #container2 .cont3_btn .btn_1").click(function(){
        $("#sub3 #container2 .cont3_body").show()
        $("#sub3 #container2 .cont3_body2").hide()
        $("#sub3 #container2 .cont3_btn .btn_1").css({color: "#fff", fontWeight: "600", background: "#255897", border: "none"})
        $("#sub3 #container2 .cont3_btn .btn_2").css({color: "#666", fontWeight: "400", background: "#fff", border: "1px solid #666"})
    })
    $("#sub3 #container2 .cont3_btn .btn_2").click(function(){
        $("#sub3 #container2 .cont3_body").hide()
        $("#sub3 #container2 .cont3_body2").show()
        $("#sub3 #container2 .cont3_btn .btn_1").css({color: "#666", fontWeight: "400", background: "#fff", border: "1px solid #666",})
        $("#sub3 #container2 .cont3_btn .btn_2").css({color: "#fff", fontWeight: "600", background: "#255897", border: "none"})


    })
})







//서브페이지 메뉴 관련
$(function(){
   $(".list_icon").click(function(){
    $(".list_body").slideToggle('400')
   })

   $(".list_body").mouseleave(function(){
    $(".list_body").stop().slideUp()
   })
});



$(window).resize(function(){
    if($(window).width() < 1050){
        $("#header .header_bar .m_gnb li .m_menu_icon").removeClass('active');
        $('#header .header_bar .gnb li a').removeClass('active')
        $("#header .header_bar .m_gnb .search_ic1  .src_icon1").removeClass('active');
    }
    if($(window).width() > 767){
        $(".list_body").hide()
    }
});
    