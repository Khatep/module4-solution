// STEP 6: Wrap in an IIFE
(function(window) {
    // STEP 7: Create byeSpeaker object
    var byeSpeaker = {};

    // STEP 8: Attach speak method
    var speakWord = "Good Bye";
    byeSpeaker.speak = function(name) {
        console.log(speakWord + " " + name);
    };

    // STEP 9: Expose byeSpeaker globally
    window.byeSpeaker = byeSpeaker;

})(window);
