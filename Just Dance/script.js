// ===============================
// MY DANCE GAME SCRIPT
// ===============================


// Screens

const mainMenu = document.getElementById("mainMenu");
const profileScreen = document.getElementById("profileScreen");
const createProfileScreen = document.getElementById("createProfileScreen");
const songScreen = document.getElementById("songScreen");


// Buttons

const playBtn = document.getElementById("playBtn");

const newProfileButton = document.getElementById("newProfileButton");
const backButton = document.getElementById("backButton");

const createButton = document.getElementById("createButton");
const cancelCreate = document.getElementById("cancelCreate");

const songsBack = document.getElementById("songsBack");

const endSong = document.getElementById("endSong");


// Profile

const profileContainer = document.getElementById("profileContainer");
const profileInput = document.getElementById("profileInput");


// Load saved profiles

let profiles = JSON.parse(localStorage.getItem("danceProfiles")) || [];

let currentProfile = "";


// Save profiles forever

function saveProfiles(){

    localStorage.setItem(
        "danceProfiles",
        JSON.stringify(profiles)
    );

}


// Screen changer

function showScreen(screen){

    mainMenu.classList.add("hidden");
    profileScreen.classList.add("hidden");
    createProfileScreen.classList.add("hidden");
    songScreen.classList.add("hidden");


    screen.classList.remove("hidden");

}



// ===============================
// OPEN PROFILE MENU
// ===============================

playBtn.onclick = function(){

    showScreen(profileScreen);

    loadProfiles();

};



// ===============================
// DISPLAY PROFILES
// ===============================

function loadProfiles(){

    profileContainer.innerHTML = "";


    profiles.forEach(function(profile){


        let card = document.createElement("div");

        card.className = "profile";


        card.textContent = profile.name;


        card.onclick = function(){

            currentProfile = profile.name;


            showScreen(songScreen);

        };


        profileContainer.appendChild(card);


    });


}




// ===============================
// CREATE PROFILE
// ===============================

newProfileButton.onclick = function(){

    showScreen(createProfileScreen);

};



createButton.onclick = function(){


    let name = profileInput.value.trim();



    if(name === ""){

        alert("Enter a name!");

        return;

    }



    let alreadyExists = profiles.some(function(profile){

        return profile.name === name;

    });



    if(alreadyExists){

        alert("That profile already exists!");

        return;

    }



    // Create profile with saved data

    let newProfile = {

        name:name,

        stars:0,

        highScores:{}

    };



    profiles.push(newProfile);



    saveProfiles();



    profileInput.value = "";


    showScreen(profileScreen);


    loadProfiles();


};



// Cancel

cancelCreate.onclick = function(){

    showScreen(profileScreen);

};



// Back

backButton.onclick = function(){

    showScreen(mainMenu);

};



// ===============================
// SONG SELECT
// ===============================

endSong.onclick = function(){

    alert(
        "Starting End of Beginning!\n\nDancer: "
        + currentProfile
    );


    // Teachable Machine camera will go here later

};



songsBack.onclick = function(){

    showScreen(profileScreen);

};