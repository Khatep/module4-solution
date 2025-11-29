// STEP 1: Wrap in an IIFE
(function() {
    var names = ["Yaakov", "John", "Jen", "Jason", "Paul", "Frank", "Larry", "Paula", "Laura", "Jim"];

    // STEP 10: Loop through names
    for (var i = 0; i < names.length; i++) {

        // STEP 11: Get first letter
        var firstLetter = names[i].charAt(0).toLowerCase();

        // STEP 12: Compare to 'j' and call appropriate speak method
        if (firstLetter === 'j') {
            byeSpeaker.speak(names[i]);
        } else {
            helloSpeaker.speak(names[i]);
        }
    }
})();
