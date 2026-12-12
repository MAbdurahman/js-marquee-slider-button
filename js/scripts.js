'use strict';

document.addEventListener('DOMContentLoaded', () => {

   const pauseButton = document.getElementById('pause-button');
   const marqueeSliderLeft = document.getElementById('marquee-slider-left');
   const marqueeSliderRight = document.getElementById('marquee-slider-right');

   let isPaused = false;

   function applyMarqueeSliderState() {
      marqueeSliderLeft.classList.toggle('is-paused', isPaused);
      marqueeSliderRight.classList.toggle('is-paused', isPaused);
      pauseButton.textContent = isPaused ? 'Resume' : 'Pause';
      pauseButton.setAttribute('aria-pressed', String(isPaused));
   }

   pauseButton.addEventListener('click', function () {
      isPaused = !isPaused;
      applyMarqueeSliderState();
   });

   // by default, marquee slider is not paused
   applyMarqueeSliderState();
});