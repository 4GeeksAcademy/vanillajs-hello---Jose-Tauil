window.onload = function () {

    let who = ['A monkey','A ninja','A robot','An alien'];
    let action = ['ate','lost', 'ruined','hid'];
    let what = ['my phone','my homework','my laptop','my backpack'];
    let when = ['before class','last night','this morning','during lunch'];

        function randomElement(array) {
        return array[Math.floor(Math.random() * array.length)];
    }

        let excuse = 
                randomElement(who) + " " +
                randomElement(action) + " " +
                randomElement(what) + " " +
                randomElement(when);

    document.getElementById("excuse").innerHTML = excuse;
};

    
