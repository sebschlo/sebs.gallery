var vid_walls = ['#vid_wall1', '#vid_wall2', '#vid_wall3', '#vid_wall4', '#vid_wall5'];
var vid_transN_f = ['#vid_trans1_f', '#vid_trans2_f', '#vid_trans3_f', '#vid_trans4_f'];
var vid_transN_r = ['#vid_trans1_r', '#vid_trans2_r', '#vid_trans3_r', '#vid_trans4_r'];
var div_walls = ['#div_wall1', '#div_wall2', '#div_wall3', '#div_wall4', '#div_wall5', ]
var global_index = -1;
var in_transition = true;
var muted = false;

$('#vid_intro').on('play', function() {
  $('.loader').addClass('hidden');
});

$('#vid_intro').get(0).onended = function() {
  $('.enter_button_wrapper').addClass('appear');
  $('#vid_intro_loop').removeClass('hidden').get(0).play();
  $(this).remove();
  mixpanel.track('vid_intro_end');
};

$('.enter_button_wrapper > button').on('click', function() {
  if (global_index < 0) {
    $('#vid_enter').removeClass('hidden').get(0).play();
    $('#vid_intro_loop').remove();
    $(this).removeClass('appear').addClass('disappear');
    mixpanel.track('btn_enter_click');
  }
});

$('#vid_enter').get(0).onended = function() {
    global_index = 0;
    $(vid_walls[global_index]).removeClass('hidden').get(0).play();
    $(this).remove();
    $('#btn_next').removeClass('hidden').addClass('enter');
    in_transition = false;
    mixpanel.track('vid_enter_end');
};

$('#btn_next').on('click', function () {
  mixpanel.track('btn_next_click');
  if (global_index+1 < vid_walls.length && !in_transition) {
    in_transition = true;
    $(vid_walls[global_index]).addClass('hidden').get(0).pause();
    $(vid_transN_f[global_index]).removeClass('hidden').get(0).play();
  }
});

$('.vid_trans_f').each(function(index) {
  $(this).get(0).onended = function() {
    $(this).addClass('hidden');
    global_index++;
    $(vid_walls[global_index]).removeClass('hidden').get(0).play();
    in_transition = false;
    $('#btn_back').removeClass('hidden');
    if (global_index == vid_walls.length - 1) {
      $('#btn_next').addClass('hidden');
    }
    mixpanel.track('vid_trans_f_end');
  };
});

$('#btn_back').on('click', function () {
  mixpanel.track('btn_back_click');
  if (global_index-1 >= 0 && !in_transition) {
    in_transition = true;
    $(vid_walls[global_index]).addClass('hidden').get(0).pause();
    $(vid_transN_r[global_index-1]).removeClass('hidden').get(0).play();
  };
});

$('.vid_trans_r').each(function(index) {
  $(this).get(0).onended = function() {
    $(this).addClass('hidden');
    global_index--;
    $(vid_walls[global_index]).removeClass('hidden').get(0).play();
    in_transition = false;
    $('#btn_next').removeClass('hidden');
    if (global_index == 0) {
      $('#btn_back').addClass('hidden');
    }
    mixpanel.track('vid_trans_r_end');
  };
});

$('#btn_mute').on('click', function() {
  muted = !muted;
  $('video').each(function(index) {
    $(this).get(0).muted = muted;
  })
  if (muted) {
    $('.fa-volume-up').addClass('hidden');
    $('.fa-volume-off').removeClass('hidden');
    mixpanel.track('btn_mute_on');
  } else {
    $('.fa-volume-up').removeClass('hidden');
    $('.fa-volume-off').addClass('hidden');
    mixpanel.track('btn_mute_off');
  }
})
