$(function(){
    $(".info-icon").click(function(){
        $(".popup").show();
    })
    $(".close-btn").click(function(){
        $(".popup").hide();
    })
});

$(function(){
    $(".fold-btn").click(function(){
        $(".conts-txt").slideToggle();
    });
});