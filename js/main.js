
// Show and hide scroll fold border and scroll arrow
function checkBorderForViewports() {
  // Safety check: make sure site is initialized
  if (typeof global_index === 'undefined' || global_index < 0 || !div_walls || div_walls.length === 0) {
    return;
  }
  
  var $currentWall = $(div_walls[global_index]);
  if (!$currentWall.length || !$currentWall.is(':visible')) {
    return;
  }
  
  var scrollTop = $currentWall.scrollTop();
  var wallHeight = $currentWall.innerHeight();
  var contentHeight = $currentWall[0].scrollHeight;
  var isAtBottom = scrollTop + wallHeight >= (contentHeight - 10);
  var hasScrollableContent = contentHeight > wallHeight;
  
  if (hasScrollableContent) {
    if (isAtBottom) {
      $currentWall.css('border-bottom', 'none');
      $('#scroll-arrow').addClass('hidden');
    } else {
      $currentWall.css('border-bottom', '1px solid rgb(0, 0, 0, 0.5)');
      $('#scroll-arrow').removeClass('hidden'); 
    }
  } else {
    // No scrollable content: no border, no arrow
    $currentWall.css('border-bottom', 'none');
    $('#scroll-arrow').addClass('hidden');
  }
} 

function positionScrollArrow() {
  var $currentWall = $(div_walls[global_index]);
  
  if (!$currentWall.is(':visible')) {
    return;
  }
  
  var wallOffset = $currentWall.offset();
  var wallWidth = $currentWall.outerWidth();
  
  var arrowLeft = wallOffset.left + (wallWidth / 2);
  
  $('#scroll-arrow').css({
    'left': arrowLeft + 'px',
    'transform': 'translateX(-50%)'
  });
  
  // Initialize lucide icons for the arrow
  lucide.createIcons();
}

checkBorderForViewports()
$('.wall_instance').on('scroll', function() {
  checkBorderForViewports();
});

// Extensions and helper funcs
jQuery.fn.extend({
  appear: function() {
    checkBorderForViewports();
    return this.removeClass('disappear hidden').addClass('appear');
  },
  disappear: function() {
    return this.removeClass('appear').addClass('disappear hidden');
  }
})

// Global vars
var vid_walls = ['#vid_wall1', '#vid_wall2', '#vid_wall3', '#vid_wall4', '#vid_wall5'];
var vid_transN_f = ['#vid_trans1_f', '#vid_trans2_f', '#vid_trans3_f', '#vid_trans4_f'];
var vid_transN_r = ['#vid_trans1_r', '#vid_trans2_r', '#vid_trans3_r', '#vid_trans4_r'];
var div_walls = ['#div_wall1', '#div_wall2', '#div_wall3', '#div_wall4', '#div_wall5'];
var hash_nav = ["#0", "#1", "#2", "#3", "#4"];
var global_index = -1;
var in_transition = false;
var muted = true; // Start muted
var mobile_site = false;
var iOS = /iPad|iPhone|iPod/.test(navigator.userAgent) && !window.MSStream;
var saved_scroll_position = 0;
var updating_hash_programmatically = false; // Flag to prevent circular hash events
var project_images = [];
var current_image_index = -1;
var gallery_audio_initialized = false;

// Mobile detection - do this early
function mobileAndTabletcheck() {
  var check = false;
  (function(a){if(/(android|bb\d+|meego).+mobile|avantgo|bada\/|blackberry|blazer|compal|elaine|fennec|hiptop|iemobile|ip(hone|od)|iris|kindle|lge |maemo|midp|mmp|mobile.+firefox|netfront|opera m(ob|in)i|palm( os)?|phone|p(ixi|re)\/|plucker|pocket|psp|series(4|6)0|symbian|treo|up\.(browser|link)|vodafone|wap|windows ce|xda|xiino|android|ipad|playbook|silk/i.test(a)||/1207|6310|6590|3gso|4thp|50[1-6]i|770s|802s|a wa|abac|ac(er|oo|s\-)|ai(ko|rn)|al(av|ca|co)|amoi|an(ex|ny|yw)|aptu|ar(ch|go)|as(te|us)|attw|au(di|\-m|r |s )|avan|be(ck|ll|nq)|bi(lb|rd)|bl(ac|az)|br(e|v)w|bumb|bw\-(n|u)|c55\/|capi|ccwa|cdm\-|cell|chtm|cldc|cmd\-|co(mp|nd)|craw|da(it|ll|ng)|dbte|dc\-s|devi|dica|dmob|do(c|p)o|ds(12|\-d)|el(49|ai)|em(l2|ul)|er(ic|k0)|esl8|ez([4-7]0|os|wa|ze)|fetc|fly(\-|_)|g1 u|g560|gene|gf\-5|g\-mo|go(\.w|od)|gr(ad|un)|haie|hcit|hd\-(m|p|t)|hei\-|hi(pt|ta)|hp( i|ip)|hs\-c|ht(c(\-| |_|a|g|p|s|t)|tp)|hu(aw|tc)|i\-(20|go|ma)|i230|iac( |\-|\/)|ibro|idea|ig01|ikom|im1k|inno|ipaq|iris|ja(t|v)a|jbro|jemu|jigs|kddi|keji|kgt( |\/)|klon|kpt |kwc\-|kyo(c|k)|le(no|xi)|lg( g|\/(k|l|u)|50|54|\-[a-w])|libw|lynx|m1\-w|m3ga|m50\/|ma(te|ui|xo)|mc(01|21|ca)|m\-cr|me(rc|ri)|mi(o8|oa|ts)|mmef|mo(01|02|bi|de|do|t(\-| |o|v)|zz)|mt(50|p1|v )|mwbp|mywa|n10[0-2]|n20[2-3]|n30(0|2)|n50(0|2|5)|n7(0(0|1)|10)|ne((c|m)\-|on|tf|wf|wg|wt)|nok(6|i)|nzph|o2im|op(ti|wv)|oran|owg1|p800|pan(a|d|t)|pdxg|pg(13|\-([1-8]|c))|phil|pire|pl(ay|uc)|pn\-2|po(ck|rt|se)|prox|psio|pt\-g|qa\-a|qc(07|12|21|32|60|\-[2-7]|i\-)|qtek|r380|r600|raks|rim9|ro(ve|zo)|s55\/|sa(ge|ma|mm|ms|ny|va)|sc(01|h\-|oo|p\-)|sdk\/|se(c(\-|0|1)|47|mc|nd|ri)|sgh\-|shar|sie(\-|m)|sk\-0|sl(45|id)|sm(al|ar|b3|it|t5)|so(ft|ny)|sp(01|h\-|v\-|v )|sy(01|mb)|t2(18|50)|t6(00|10|18)|ta(gt|lk)|tcl\-|tdg\-|tel(i|m)|tim\-|t\-mo|to(pl|sh)|ts(70|m\-|m3|m5)|tx\-9|up(\.b|g1|si)|utst|v400|v750|veri|vi(rg|te)|vk(40|5[0-3]|\-v)|vm40|voda|vulc|vx(52|53|60|61|70|80|81|83|85|98)|w3c(\-| )|webc|whit|wi(g |nc|nw)|wmlb|wonu|x700|yas\-|your|zeto|zte\-/i.test(a.substr(0,4))) check = true;})(navigator.userAgent||navigator.vendor||window.opera);
  return check;
}

// Set mobile_site early
if (mobileAndTabletcheck()) {
  mobile_site = true;
  console.log('mobile site detected');
}

mixpanel.track('init');

// Initialize audio state
$(document).ready(function() {
  // Load mute state from local storage, default to true (muted)
  var savedMuteState = localStorage.getItem('gallery_muted');
  var initialMuteState = savedMuteState !== null ? JSON.parse(savedMuteState) : true;
  setAudioState(initialMuteState);

  // Defer gallery audio initialization until first user interaction
  $(document).one('click keydown', function() {
    init_gallery_audio();
  });
});

// Helper function to initialize and play gallery audio safely on user interaction
function init_gallery_audio() {
  if (gallery_audio_initialized || global_index < 0) {
    return;
  }
  
  var insideAudio = $('#inside_audio').get(0);
  if (insideAudio) {
    insideAudio.play().catch(function(e) {
      console.log('Audio play prevented:', e);
    });
    gallery_audio_initialized = true;
  }
}

// Helper function to play videos on mobile
function playVideo(videoElement) {
  if (videoElement) {
    const playPromise = videoElement.play();
    
    if (playPromise !== undefined) {
      playPromise.then(() => {
        // Autoplay started successfully
      }).catch(error => {
        // Autoplay failed - likely due to mobile restrictions
        // Add a user interaction event to play the video
        if (!mobile_site) {
          console.log('Autoplay prevented:', error);
        }
      });
    }
  }
}

// Helper function to handle audio state
function setAudioState(shouldMute) {
  muted = shouldMute;
  localStorage.setItem('gallery_muted', muted);
  $('.audio').each(function() {
    $(this).prop('muted', muted);
  });
  if (muted) {
    $('#mute_icon').addClass('hidden');
    $('#unmute_icon').removeClass('hidden');
  } else {
    $('#mute_icon').removeClass('hidden');
    $('#unmute_icon').addClass('hidden');
  }
}

checkforVideo();
hash_intercept();

// Handle browser back/forward button navigation
window.addEventListener('hashchange', function() {
  console.log('Hash changed to:', window.location.hash, 'Current global_index:', global_index, 'Programmatic:', updating_hash_programmatically);
  if (!updating_hash_programmatically) {
    hash_intercept();
  }
  updating_hash_programmatically = false;
});

// URL hash navigation intercept
function hash_intercept() {
  mixpanel.track('hash_intercepted');
  var hashParts = window.location.hash.split('/');
  var page = hashParts[0];
  var project = hashParts[1]; // project name if exists
  
  var idx = hash_nav.findIndex(x => x == page);
  if (idx >= 0) {
    // Only switch walls if we're not already on the target wall
    if (idx !== global_index) {
      switch_to_index(idx);
    }
    
    // If there's a project specified, open it after a short delay
    if (project) {
      // Check if we're already showing this project to avoid double loading
      var isProjectVisible = $(div_walls[global_index]).children('.wall_content').is(':visible');
      if (!isProjectVisible) {
        setTimeout(function() {
          var projectSrc = 'content/' + project + '.md';
          enter_project_page(projectSrc, false);
        }, 100);
      }
    } else {
      // If no project specified, make sure we're showing the wall (not a project)
      if ($(div_walls[global_index]).children('.wall_content').is(':visible')) {
        // We're currently in a project but URL shows no project, so close it
        leave_project_page(false); // false = don't update hash again
      }
    }
  }
}

function switch_to_index(index) {
  if (in_transition) {
    return
  }
  mixpanel.track('switch_to_index', {
    'current_page': global_index,
    'target_page': index
  });
  $('#scroll-arrow').addClass('hidden');
  $('#intro_wall').remove();
  $('#outside_audio').remove();
  $('#btn_play').remove();
  $('#btn_enter').remove();
  $('.loader').remove();
  $('#vid_intro').remove();
  $('#vid_enter').remove();
  $(vid_walls[global_index]).disappear();
  $(div_walls[global_index]).disappear();
  global_index = index;
  $(vid_walls[global_index]).appear();
  $(div_walls[global_index]).appear();
  
  // Update URL hash to reflect current wall
  updating_hash_programmatically = true;
  window.location.hash = hash_nav[global_index];
  
  update_nav_buttons();
  
  // Position scroll arrow for new wall and add hover handlers
  setTimeout(function() {
    positionScrollArrow();
    cleanupOldHoverElements();
    checkBorderForViewports(); // Set state for new wall
  }, 200);
  
  // Hide mobile close project button when switching to wall view
  if (mobile_site) {
    $('#close-project-button').addClass('hidden');
  }
  
  in_transition = false;
}

// Intro Video Load State Check
function checkforVideo() {
  var b = setInterval(function() {
    var vidElement = $('#vid_intro').get(0);
    if(vidElement && vidElement.readyState >= 3){
      //Video is loaded
      $('.loader').disappear();
      playVideo(vidElement);
      show_enter_button();
      clearInterval(b);
    }
  },100);
}

// Intro Stage Button Listeners
$('#btn_play').on('click', function () {
  // Play Button -> Start Intro Video
  var introVideo = $('#vid_intro').get(0);
  playVideo(introVideo);
  $('#outside_audio').get(0).play().catch(function(e) {
    console.log('Audio play prevented:', e);
  });
  $('#btn_play').disappear();
  window.setTimeout(show_enter_button, 1000);
  mixpanel.time_event('vid_intro_start');
});
$('#btn_enter').on('click', enter_site);
document.addEventListener('keypress', function(e){
  var key = e.which || e.keyCode;
  if (key === 13) { // 13 is enter
    enter_site();
  }
});

// Display Enter Button on Intro Vid End
function show_enter_button() {
  $('#btn_enter').appear();
  mixpanel.track('vid_intro_end');
};

function enter_site() {
  if (global_index < 0) {
    $('#outside_audio').get(0).pause();
    $('.centered_wrapper').remove();
    $('.loader').remove();
    $('#vid_intro').remove();
    $('#btn_mute').parent().removeClass('hidden');
    $('#btn_mute').removeClass('disabled'); // Enable mute button
    
    // Start inside audio
    var insideAudio = $('#inside_audio').get(0);
    insideAudio.play().catch(function(e) {
      console.log('Audio play prevented:', e);
    });
    gallery_audio_initialized = true;
    
    // Apply stored mute state to all audio elements and UI
    setAudioState(muted);
    
    var enterVideo = $('#vid_enter').removeClass('hidden').get(0);
    playVideo(enterVideo);
  }
  mixpanel.track('btn_enter_click');
};

var enter_vid = $('#vid_enter').get(0);
if (typeof enter_vid != "undefined") {
  enter_vid.onended = vid_enter_ended;
}

function vid_enter_ended() {
  global_index = 0;
  $(vid_walls[global_index]).removeClass('hidden');
  $(this).remove();
  $(div_walls[global_index]).appear();
  
  // Update URL hash when entering gallery for the first time
  updating_hash_programmatically = true;
  window.location.hash = hash_nav[global_index];
  
  update_nav_buttons();
  
  // Position scroll arrow for initial wall and add hover handlers
  setTimeout(function() {
    positionScrollArrow();
    cleanupOldHoverElements();
    checkBorderForViewports(); // Set initial state now that gallery is fully loaded
  }, 200); // Slightly longer delay to ensure everything is ready
  
  // Ensure hamburger button is shown on mobile (in case mobile detection happened after video setup)
  if (mobile_site) {
    $('#mobile-menu-toggle').removeClass('hidden');
  }
  
  in_transition = false;
  mixpanel.track('vid_enter_end');
};


// Main stage navigation update
function update_nav_buttons() {
  // Show left menu when in gallery (or hamburger on mobile)
  if (global_index >= 0) {
    $('#left-menu').removeClass('hidden');
    if (mobile_site) {
      $('#mobile-menu-toggle').removeClass('hidden');
    }
  }
  
  // Make sure we're in wall view (not project view)
  $('#close-project-controls').addClass('hidden');
  $('.turn-controls').removeClass('hidden');
  
  // Update active menu section
  $('.menu-section').removeClass('active');
  $(`.menu-section[data-wall="${global_index}"]`).addClass('active');
  
  // Update turn button states
  if (global_index == vid_walls.length - 1) {
    $('#turn-left').addClass('disabled');
    $('#turn-right').removeClass('disabled');
  } else if (global_index == 0) {
    $('#turn-left').removeClass('disabled');
    $('#turn-right').addClass('disabled');
  } else {
    $('#turn-left').removeClass('disabled');
    $('#turn-right').removeClass('disabled');
  }
}

function enter_project_page(src, updateHash) {
  // Store current scroll position before entering painting
  saved_scroll_position = $(div_walls[global_index]).scrollTop();
  
  if (updateHash !== false) {
    // Extract project name from src path for URL hash
    var projectName = src.replace('content/', '').replace('.md', '');
    
    // Update URL hash to include project: #2/project_name
    updating_hash_programmatically = true;
    window.location.hash = hash_nav[global_index] + '/' + projectName;
  }
  
  mixpanel.track('painting_entered', {'page': src});
  $(div_walls[global_index]).children('.wall_paintings').disappear();
  
  $('#scroll-arrow').addClass('hidden');
  
  $.get(src, function(markdown) {
    var html = marked.parse(markdown);
    // Make all links open in new tabs
    html = html.replace(/<a /g, '<a target="_blank" ');
    
    // Process image modifiers
    html = processImageModifiers(html);
    
    $(div_walls[global_index]).children('.wall_content').html(html).appear();
    checkBorderForViewports();
    addImageModalHandlers();
  }).fail(function(error) {
    console.error('Error fetching markdown:', error);
  })
  $(div_walls[global_index]).scrollTop(0);
  $('#left-menu').removeClass('hidden');
  
  // Show close project button and hide turn buttons
  $('#close-project-controls').removeClass('hidden');
  $('.turn-controls').addClass('hidden');
  
  // Show mobile close project button on mobile
  if (mobile_site) {
    $('#close-project-button').removeClass('hidden');
  }
}

$('.btn_painting').on('click', function() {
  var src = $(this).attr('src');
  enter_project_page(src);
});

function leave_project_page(updateHash) {
  $(div_walls[global_index]).children('.wall_content').disappear();
  $(div_walls[global_index]).children('.wall_paintings').appear();
  
  // Restore saved scroll position instead of resetting to 0
  $(div_walls[global_index]).scrollTop(saved_scroll_position);
  
  // Update URL hash to just the wall (remove project) if requested
  if (updateHash !== false) {
    updating_hash_programmatically = true;
    window.location.hash = hash_nav[global_index];
  }
  
  // Hide close project button and show turn buttons again
  $('#close-project-controls').addClass('hidden');
  $('.turn-controls').removeClass('hidden');
  $('#left-menu').removeClass('hidden');
  
  // Hide mobile close project button on mobile
  if (mobile_site) {
    $('#close-project-button').addClass('hidden');
  }
  
  setTimeout(function() {
    positionScrollArrow();
    cleanupOldHoverElements();
    checkBorderForViewports();
  }, 200);
  
  update_nav_buttons();
}

$('#btn_close').on('click', function() {
  leave_project_page();
  closeMobileMenu();
});

// Navigation system handlers
$('#turn-left').on('click', function () {
  if ($(this).hasClass('disabled') || in_transition) return;
  
  closeMobileMenu();
  mixpanel.track('turn_left_click', {'current_page': global_index});
  if (global_index+1 < vid_walls.length) {
    in_transition = true;
    $('#scroll-arrow').addClass('hidden');
    $(vid_walls[global_index]).addClass('hidden');
    var transVideo = $(vid_transN_f[global_index]).removeClass('hidden').get(0);
    playVideo(transVideo);
    $(div_walls[global_index]).disappear();
  }
});

$('#turn-right').on('click', function () {
  if ($(this).hasClass('disabled') || in_transition) return;
  
  closeMobileMenu();
  mixpanel.track('turn_right_click', {'current_page': global_index});
  if (global_index-1 >= 0) {
    in_transition = true;
    $('#scroll-arrow').addClass('hidden');
    $(vid_walls[global_index]).addClass('hidden');
    var transVideo = $(vid_transN_r[global_index-1]).removeClass('hidden').get(0);
    playVideo(transVideo);
    $(div_walls[global_index]).removeClass('appear').addClass('disappear');
  }
});

// Mobile menu toggle - use event delegation to ensure it works even if button added later
$(document).on('click', '#mobile-menu-toggle', function() {
  $('#left-menu').toggleClass('mobile-open');
  mixpanel.track('mobile_menu_toggle');
});

// Mobile close project button
$(document).on('click', '#close-project-button', function() {
  leave_project_page();
  mixpanel.track('mobile_close_project');
});

// Close mobile menu when clicking outside (on mobile)
$(document).on('click', function(e) {
  if (mobile_site && $('#left-menu').hasClass('mobile-open')) {
    // Check if click is outside the menu and not on the hamburger button
    if (!$(e.target).closest('#left-menu, #mobile-menu-toggle, #close-project-button').length) {
      closeMobileMenu();
    }
  }
});

function closeMobileMenu() {
  if (mobile_site) {
    $('#left-menu').removeClass('mobile-open');
  }
}

// Menu section click handlers - handle both text clicks and arrow clicks
$(document).on('click', '.menu-text, .menu-title', function(e) {
  // Don't trigger if clicking on expand arrow
  if ($(e.target).closest('.expand-arrow').length) {
    return;
  }
  
  var $menuSection = $(this).closest('.menu-section');
  var wallIndex = parseInt($menuSection.attr('data-wall'));
  
  mixpanel.track('menu_section_click', {'wall': wallIndex});
  
  if (wallIndex !== global_index && !in_transition) {
    // If we're currently in a project, we need to leave it first
    if ($(div_walls[global_index]).children('.wall_content').is(':visible')) {
      leave_project_page(false); // false = don't update hash, we'll do it in switch_to_index
    }
    
    switch_to_index(wallIndex);
    closeMobileMenu();
  }
});

// Expand arrow click handlers (mobile)
$(document).on('click', '.expand-arrow', function(e) {
  e.preventDefault();
  e.stopPropagation();
  
  var $submenu = $(this).closest('.menu-section').find('.submenu');
  var $arrow = $(this);
  
  if ($submenu.hasClass('show')) {
    $submenu.removeClass('show');
    $arrow.removeClass('rotated');
  } else {
    // Close other submenus first
    $('.submenu').removeClass('show');
    $('.expand-arrow').removeClass('rotated');
    
    // Open this submenu
    $submenu.addClass('show');
    $arrow.addClass('rotated');
  }
  
  mixpanel.track('expand_arrow_click');
});

// Submenu item click handlers  
$(document).on('click', '.submenu-item', function() {
  var projectName = $(this).attr('data-project');
  var wallIndex = parseInt($(this).closest('.menu-section').attr('data-wall'));
  
  mixpanel.track('submenu_item_click', {'project': projectName, 'wall': wallIndex});
  
  // Close mobile menu
  closeMobileMenu();
  
  // First switch to the wall if not already there
  if (wallIndex !== global_index && !in_transition) {
    switch_to_index(wallIndex);
    // Delay project opening to allow wall transition
    setTimeout(function() {
      enter_project_page('content/' + projectName + '.md');
    }, 100);
  } else {
    // Already on the right wall, open project directly
    enter_project_page('content/' + projectName + '.md');
  }
});

// Hover functionality for submenus
if (!mobile_site) {
  $('.menu-section').hover(
    function() {
      // Mouse enter
      var $submenu = $(this).find('.submenu');
      if ($submenu.length > 0) {
        // Clear any existing timeout
        clearTimeout($(this).data('hideTimeout'));
        
        // Show submenu with animation
        $submenu.addClass('show');
      }
    },
    function() {
      // Mouse leave
      var $submenu = $(this).find('.submenu');
      var $section = $(this);
      
      if ($submenu.length > 0) {
        // Set timeout to hide submenu after delay
        var hideTimeout = setTimeout(function() {
          $submenu.removeClass('show');
        }, 200); // 200ms delay
        
        $section.data('hideTimeout', hideTimeout);
      }
    }
  );
  
  // Prevent submenu from hiding when hovering over it
  $('.submenu').hover(
    function() {
      // Cancel hide timeout when hovering over submenu
      clearTimeout($(this).closest('.menu-section').data('hideTimeout'));
    },
    function() {
      // Hide submenu when leaving it
      var $submenu = $(this);
      setTimeout(function() {
        $submenu.removeClass('show');
      }, 200);
    }
  );
}

// Update mute button click handler
$('#btn_mute').on('click', function() {
  setAudioState(!muted);
  if (muted) {
    mixpanel.track('btn_mute_on');
  } else {
    mixpanel.track('btn_mute_off');
  }
});


// Transition handlers
$('.vid_trans_f').each(function(index) {
  $(this).get(0).onended = function() {
    global_index++;
    $(vid_walls[global_index]).removeClass('hidden');
    $(this).addClass('hidden');
    $(div_walls[global_index]).appear();
    in_transition = false;
    update_nav_buttons();
    setTimeout(function() {
      positionScrollArrow();
      cleanupOldHoverElements();
      checkBorderForViewports();
    }, 200);
    updating_hash_programmatically = true;
    window.location.hash = hash_nav[global_index];
    mixpanel.track('vid_trans_f_end');
  };
});

$('.vid_trans_r').each(function(index) {
  $(this).get(0).onended = function() {
    global_index--;
    $(vid_walls[global_index]).removeClass('hidden');
    $(this).addClass('hidden');
    $(div_walls[global_index]).appear();
    in_transition = false;
    update_nav_buttons();
    setTimeout(function() {
      positionScrollArrow();
      cleanupOldHoverElements();
      checkBorderForViewports();
    }, 200);
    updating_hash_programmatically = true;
    window.location.hash = hash_nav[global_index];
    mixpanel.track('vid_trans_r_end');
  };
});

// Window resize handler to reposition arrow
$(window).on('resize', function() {
  setTimeout(positionScrollArrow, 100);
});

// Scroll arrow click handler
$('#scroll-arrow').on('click', function() {
  var $currentWall = $(div_walls[global_index]);
  if ($currentWall.length) {
    var scrollAmount = $currentWall.innerHeight() * 0.5; // Scroll by half viewport height
    $currentWall.animate({
      scrollTop: $currentWall.scrollTop() + scrollAmount
    }, 500); // Smooth scroll
    mixpanel.track('scroll_arrow_click');
  }
});

// HANDLE MOBILE - rest of mobile setup
if (mobile_site) {
  mixpanel.track('mobile_redirect');
  in_transition = false;
  
  // Add mobile class to body for CSS targeting
  $('body').addClass('mobile-site');


  // On mobile, still keep videos but make sure they can autoplay
  $('.audio').each(function() {
    $(this).prop('muted', true);
  });
  
  $('video').each(function() {
    $(this).prop('muted', true);
    $(this).attr('playsinline', '');
    $(this).attr('autoplay', '');
  });

  // Mobile specific setup - show hamburger button when in gallery
  $('.centered_wrapper').css({'padding-right' : '40px'});
  $('.vid_wall').addClass('fullscreen-bg_img-mobile');
  $('.wall_instance').addClass('wall_instance_mobile');
  
  // Show hamburger button if we're already in the gallery
  if (global_index >= 0) {
    $('#mobile-menu-toggle').removeClass('hidden');
  }
  
  hash_intercept();
}

// Image Modal Functions
function openImageModal(imageSrc) {
  var modal = $('#imageModal');
  var modalImg = $('#modalImage');

  // Find all images in the current project content
  project_images = [];
  $(div_walls[global_index]).find('.wall_content img').each(function() {
    project_images.push($(this).attr('src'));
  });

  current_image_index = project_images.indexOf(imageSrc);

  modalImg.attr('src', imageSrc);
  modal.removeClass('hidden').addClass('show');

  updateModalNav();

  // Track modal opening
  mixpanel.track('image_modal_opened', {'image_src': imageSrc});
}

function closeImageModal() {
  var modal = $('#imageModal');
  modal.removeClass('show');

  // Use setTimeout to match CSS transition duration
  setTimeout(function() {
    modal.addClass('hidden');
  }, 300);

  mixpanel.track('image_modal_closed');
}

function updateModalNav() {
  if (project_images.length > 1) {
    $('#modal-prev').toggleClass('hidden', current_image_index === 0);
    $('#modal-next').toggleClass('hidden', current_image_index === project_images.length - 1);
  } else {
    $('#modal-prev').addClass('hidden');
    $('#modal-next').addClass('hidden');
  }
}

function showNextImage() {
  if (current_image_index < project_images.length - 1) {
    current_image_index++;
    $('#modalImage').attr('src', project_images[current_image_index]);
    updateModalNav();
  }
}

function showPrevImage() {
  if (current_image_index > 0) {
    current_image_index--;
    $('#modalImage').attr('src', project_images[current_image_index]);
    updateModalNav();
  }
}


// Modal event listeners
$('.image-modal-close').on('click', closeImageModal);
$('#modal-next').on('click', showNextImage);
$('#modal-prev').on('click', showPrevImage);

// Close modal when clicking outside the image
$('#imageModal').on('click', function(e) {
  if (e.target === this) {
    closeImageModal();
  }
});

// Close modal with ESC key, or close mobile menu
$(document).on('keydown', function(e) {
  if (e.keyCode === 27) {
    if ($('#imageModal').hasClass('show')) {
      closeImageModal();
    } else if ($('#left-menu').hasClass('mobile-open')) {
      closeMobileMenu();
    }
  } else if (e.keyCode === 37) { // Left arrow
    if ($('#imageModal').hasClass('show')) {
      showPrevImage();
    }
  } else if (e.keyCode === 39) { // Right arrow
    if ($('#imageModal').hasClass('show')) {
      showNextImage();
    }
  }
});

// Process image modifiers using jQuery DOM manipulation - much more reliable!
function processImageModifiers(html) {
  var $content = $('<div>').html(html);
  
  // Process banner images
  $content.find('img').each(function() {
    var $img = $(this);
    var alt = $img.attr('alt');
    
    if (alt && alt.indexOf('|') !== -1) {
      var parts = alt.split('|');
      var cleanAlt = parts[0].trim();
      var modifier = parts[1].trim();

      $img.attr('alt', cleanAlt);

      if (modifier === 'banner') {
        $img.addClass('img-banner');
      }
    }
  });
  
  return $content.html();
}

// Add click handlers to wall_content images
function addImageModalHandlers() {
  $('.wall_content img').off('click.imageModal').on('click.imageModal', function(e) {
    e.preventDefault();
    e.stopPropagation();
    openImageModal($(this).attr('src'));
  });
}

// Clean up any old hover elements (no longer needed)
function cleanupOldHoverElements() {
  $('.btn_painting .see-more-overlay, .btn_painting .see-more-text, .side-info').remove();
  $('.btn_painting img').off('mousemove.hover mouseenter.hover mouseleave.hover');
}

