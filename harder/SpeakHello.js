// STEP 2: Wrap in an IIFE
(function(window) {
    // STEP 3: Create helloSpeaker object
    var helloSpeaker = {};

    // STEP 4: Attach speak method
    var speakWord = "Hello";
    helloSpeaker.speak = function(name) {
        console.log(speakWord + " " + name);
    };

    // STEP 5: Expose helloSpeaker globally
    window.helloSpeaker = helloSpeaker;

})(window);
