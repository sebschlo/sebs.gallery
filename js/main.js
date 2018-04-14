var vid_walls = ['#vid_wall1', '#vid_wall2', '#vid_wall3', '#vid_wall4', '#vid_wall5'];
var vid_transN_f = ['#vid_trans1_f', '#vid_trans2_f', '#vid_trans3_f', '#vid_trans4_f'];
var vid_transN_r = ['#vid_trans1_r', '#vid_trans2_r', '#vid_trans3_r', '#vid_trans4_r'];
var global_index = -1;
var in_transition = true;

$('#vid_intro').get(0).onended = function() {
  $('.enter_button_wrapper').removeClass('hidden');
};

$('.enter_button_wrapper > button').on('click', function() {
  if (global_index < 0) {
    $('#vid_enter').removeClass('hidden').get(0).play();
    $('#vid_intro').remove();
    $(this).remove();
  }
});

$('#vid_enter').get(0).onended = function() {
    global_index = 0;
    $(vid_walls[global_index]).removeClass('hidden').get(0).play();
    $(this).remove()
    in_transition = false;
    console.log('Started pos: ' + global_index);
};

$('#btn_next').on('click', function () {
  if (global_index+1 < vid_walls.length && !in_transition) {
    in_transition = true;
    $(vid_walls[global_index]).addClass('hidden').get(0).pause();
    $(vid_transN_f[global_index]).removeClass('hidden').get(0).play();
    console.log('clicked next, pos; ' + global_index);
  }
});

$('.vid_trans_f').each(function(index) {
  $(this).get(0).onended = function() {
    $(this).addClass('hidden');
    global_index++;
    $(vid_walls[global_index]).removeClass('hidden').get(0).play();
    in_transition = false;
    console.log('transf ended, pos: ' + global_index);
  };
});

$('#btn_back').on('click', function () {
  if (global_index-1 >= 0 && !in_transition) {
    in_transition = true;
    $(vid_walls[global_index]).addClass('hidden').get(0).pause();
    $(vid_transN_r[global_index-1]).removeClass('hidden').get(0).play();
    console.log('clicked back, pos; ' + global_index);
  };
});

$('.vid_trans_r').each(function(index) {
  $(this).get(0).onended = function() {
    $(this).addClass('hidden');
    global_index--;
    $(vid_walls[global_index]).removeClass('hidden').get(0).play();
    in_transition = false;
    console.log('transr ended, pos: ' + global_index);
  };
});
