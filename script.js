const playButton = document.getElementById("playbutton");
const driveAnimation = document.getElementById("driveanimation");
const driveVideo = document.getElementById("drivevideo");
const charactersScene = document.getElementById("characters");
const postTreeCharactersScene = document.getElementById("posttreecharacters");
const forestPathScene = document.getElementById("forestpath");
const forestMusic = document.getElementById("forestmusic");
const forestLight = document.getElementById("forestlight");
const fortuneTellerScene = document.getElementById("fortuneteller");
const fortuneCloseUpScene = document.getElementById("fortunecloseup");
const characterTatiaScene = document.getElementById("charactertatia");
const charactertatiaDialogue = document.getElementById("charactertatiadialogue");
const staffHeadScene = document.getElementById("staffhead");

const characterTatiaLines = [
    { text: "Tatia: Well that was strange.", color: "#c49bd1" },
    { text: "Tatia: Wait, where did Ian go?", color: "#c49bd1" },
    { text: "Tatia: Guess I got to save the damsel in distress.", color: "#c49bd1" }
];

let characterTatiaIndex = 0;

function showCharacterTatia(index) {
    characterTatiaIndex = index;
    charactertatiaDialogue.textContent = characterTatiaLines[index].text;
    charactertatiaDialogue.style.color = characterTatiaLines[index].color;
}

showCharacterTatia(0);
const carouselScene = document.getElementById("carousel");
const carouselHiddenScene = document.getElementById("carouselhidden");
const carouselHitbox = document.getElementById("carouselhitbox");

carouselHitbox.addEventListener("click", () => {
    showScene(carouselHiddenScene);
});

const shfoundTargets = [
    ["#target1", ".shfound1", ".smallshc1"],
    ["#target2", ".shfound2", ".smallshc2"],
    ["#target3", ".shfound3", ".smallshc3"],
    ["#target4", ".shfound4", ".smallshc4"]
];
let foundCount = 0;
const totalObjects = shfoundTargets.length;

shfoundTargets.forEach(([targetSelector, foundSelector, shcSelector]) => {
    const target = document.querySelector(targetSelector);
    const found = document.querySelector(foundSelector);
    const shc = document.querySelector(shcSelector);

    if (target && found && shc) {
        let foundClicked = false;

        target.addEventListener("click", (event) => {
            event.stopPropagation();

            if (!foundClicked) {
                foundClicked = true;
                foundCount++;
                found.classList.add("visible");
                found.style.pointerEvents = "none";
                target.style.pointerEvents = "none";

                setTimeout(() => {
                    found.classList.remove("visible");
                    shc.classList.add("visible");

                if (foundCount === totalObjects) {
                showScene(staffHeadScene);
                    }
                }, 1000);
            }
        });
    }
});

const fortuneCloseUpHitbox = document.getElementById("fortunecloseuphitbox");
const treeFallAnimation = document.getElementById("treefallanimation");
const treeFallVideo = document.getElementById("treefallvideo");
const dialogueBox = document.getElementById("dialoguebox");
const scene1 = document.getElementById("scene1");
const homepage = document.getElementById("homepage");
const skipButton = document.getElementById("skipbutton");
const backButton = document.getElementById("backbutton");
const postTreeDialogueBox = document.getElementById("posttreedialoguebox");
const forestHitbox = document.getElementById("foresthitbox");

const savedLightPosition = JSON.parse(localStorage.getItem("forestLightPosition") || "null");
if (savedLightPosition) {
    forestLight.style.left = `${savedLightPosition.left}%`;
    forestLight.style.top = `${savedLightPosition.top}%`;
} else {
    forestLight.style.left = "-35%";
    forestLight.style.top = "8%";
}

const postTreeDialogueLines = [
    { text: "Ian: That could have killed us!", color: "#b8c8d8" },
    { text: "Tatia: Mashallah, brother.", color: "#c49bd1" },
    { text: "Ian: Wait, God willing we live or die?", color: "#b8c8d8" },
    { text: "Tatia: Heehee. Let's go out and see if we can move it.", color: "#c49bd1" },
    { text: "Ian: I don't think we'll be able to.", color: "#b8c8d8" },
    { text: "Tatia: You never know, I'm pretty strong. I plank five times a day.", color: "#c49bd1" },
    { text: "Ian: I guess we can try.", color: "#b8c8d8" },
    { text: "Struggles.", color: "#ffffff" },
    { text: "Ian: Are you going to help?", color: "#b8c8d8" },
    { text: "Tatia: Nah, there's no way we can lift that thing. I just wanted to see you struggle. Heehee.", color: "#c49bd1" },
    { text: "Ian: Very funny.", color: "#b8c8d8" },
    { text: "Tatia: I'm the funniest.", color: "#c49bd1" },
    { text: "Ian: That's why I married you. That and your sparkling personality, giant brain, and gorgeous face.", color: "#b8c8d8" },
    { text: "Tatia: Awe.", color: "#c49bd1" },
    { text: "Ian: Dang it, we're going to have to turn around and go back, that's another 1/2 hour.", color: "#b8c8d8" },
    { text: "Tatia: Wait do you hear that?", color: "#c49bd1" }
];

let postTreeDialogueIndex = 0;

function showPostTreeDialogue(index) {
    postTreeDialogueIndex = index;
    postTreeDialogueBox.textContent = postTreeDialogueLines[index].text;
    postTreeDialogueBox.style.color = postTreeDialogueLines[index].color;
    postTreeDialogueBox.classList.toggle("long-dialogue", postTreeDialogueLines[index].text.startsWith("Ian: That's why I married you"));
    postTreeDialogueBox.classList.toggle("marriage-dialogue", postTreeDialogueLines[index].text.startsWith("Ian: That's why I married you"));
}

const dialogueLines = [
    { text: "Ian: What a great keyboard convention!", color: "#b8c8d8" },
    { text: "Tatia: I don't remember going through a forest on the way here?", color: "#c49bd1" },
    { text: "Ian: Oh, the scenic route is faster because of the traffic.", color: "#b8c8d8" },
    { text: "Tatia: I wasn't expecting so many people in the middle of nowhere.", color: "#c49bd1" },
    { text: "Ian: Nerd Speech (I felt overstimultaed with all those people, but there was some pretty cool custom boards. I've tried the hall effect switches before, but I generally use mechanical keyboard switches. Although the hall effect ones may last longer as it has no mechanical actuation that could wear out. Personally I prefer tactile switches over linear ones with a tactile deeback bump and actuation point over linear, where it's all the same feel through the whole travel of the switch. Some people like linear for gaming though. There are also ones with adible click which can be fun, but also possibly annoying to others around. I don't like it when keyboards are too flat and uniform with little space between keys. Lots of modern laptops are like this making it easier to mess up typing as it's harder to feel the space between keys...)" , color: "#b8c8d8" },
    { text: "Tatia: I like the pretty ones and the meme ones hee hee.", color: "#c49bd1" }
];

let dialogueIndex = 0;

function showDialogue(index) {
    dialogueIndex = index;
    dialogueBox.textContent = dialogueLines[index].text;
    dialogueBox.style.color = dialogueLines[index].color;
    dialogueBox.classList.toggle("long-dialogue", dialogueLines[index].text.startsWith("Ian: Nerd Speech"));
}

function showScene(scene) {
    document.querySelector(".scene.active")?.classList.remove("active");
    scene.classList.add("active");
    skipButton.hidden = scene === scene1 || scene === homepage;
    backButton.hidden = scene === homepage;
}

showScene(homepage);
showDialogue(0);
showPostTreeDialogue(0);

function showFortuneTeller() {
    showScene(fortuneTellerScene);
}

forestHitbox.style.left = "10%";
forestHitbox.style.top = "18%";
forestHitbox.addEventListener("click", showFortuneTeller);

fortuneCloseUpHitbox.addEventListener("click", () => {
    showScene(fortuneCloseUpScene);
});

// Transport remains disabled until positioning is complete.

playButton.addEventListener("click", () => {
    showScene(driveAnimation);
    driveVideo.currentTime = 0;
    driveVideo.play();
});

driveVideo.addEventListener("ended", () => {
    showDialogue(0);
    showScene(charactersScene);
});

skipButton.addEventListener("click", () => {
    const activeScene = document.querySelector(".scene.active");

    if (activeScene === driveAnimation) {
        driveVideo.pause();
        showDialogue(0);
        showScene(charactersScene);
    } else if (activeScene === charactersScene) {
        if (dialogueIndex < dialogueLines.length - 1) {
            showDialogue(dialogueIndex + 1);
        } else {
            showScene(treeFallAnimation);
            treeFallVideo.currentTime = 0;
            treeFallVideo.play();
        }
    } else if (activeScene === treeFallAnimation) {
        treeFallVideo.pause();
        showScene(postTreeCharactersScene);
    } else if (activeScene === postTreeCharactersScene) {
        if (postTreeDialogueIndex < postTreeDialogueLines.length - 1) {
            showPostTreeDialogue(postTreeDialogueIndex + 1);
        } else {
            showScene(forestPathScene);
        }
    } else if (activeScene === forestPathScene) {
        showScene(fortuneTellerScene);
    } else if (activeScene === fortuneTellerScene) {
        showScene(fortuneCloseUpScene);
    } else if (activeScene === fortuneCloseUpScene) {
        showCharacterTatia(0);
        showScene(characterTatiaScene);
    } else if (activeScene === characterTatiaScene) {
        if (characterTatiaIndex < characterTatiaLines.length - 1) {
            showCharacterTatia(characterTatiaIndex + 1);
        } else {
            showScene(carouselScene);
        }
    } else if (activeScene === carouselScene) {
        showScene(carouselHiddenScene);
} else if (activeScene === carouselHiddenScene) {
    if (foundCount === totalObjects) {
        showScene(staffHeadScene);
    } else {
        alert("Find all 4 hidden objects before continuing!");
    }
    }else if (activeScene === staffHeadScene) {
        showScene(homepage);
 
    }
});

backButton.addEventListener("click", () => {
    const activeScene = document.querySelector(".scene.active");

    if (activeScene === scene1) {
        showScene(carouselHiddenScene);
    } else if (activeScene === carouselHiddenScene) {
        showScene(carouselScene);
    } else if (activeScene === carouselScene) {
        showCharacterTatia(characterTatiaLines.length - 1);
        showScene(characterTatiaScene);
    } else if (activeScene === characterTatiaScene) {
        if (characterTatiaIndex > 0) {
            showCharacterTatia(characterTatiaIndex - 1);
        } else {
            showScene(fortuneCloseUpScene);
        }
    } else if (activeScene === fortuneCloseUpScene) {
        showScene(fortuneTellerScene);
    } else if (activeScene === fortuneTellerScene) {
        showScene(forestPathScene);
    } else if (activeScene === forestPathScene) {
        showPostTreeDialogue(postTreeDialogueLines.length - 1);
        showScene(postTreeCharactersScene);
    } else if (activeScene === postTreeCharactersScene) {
        if (postTreeDialogueIndex > 0) {
            showPostTreeDialogue(postTreeDialogueIndex - 1);
        } else {
            showScene(treeFallAnimation);
            treeFallVideo.currentTime = 0;
            treeFallVideo.play();
        }
    } else if (activeScene === treeFallAnimation) {
        showDialogue(dialogueLines.length - 1);
        showScene(charactersScene);
    } else if (activeScene === charactersScene) {
        if (dialogueIndex > 0) {
            showDialogue(dialogueIndex - 1);
        } else {
            showScene(driveAnimation);
            driveVideo.currentTime = 0;
            driveVideo.play();
        }
    } else if (activeScene === staffHeadScene) {
        showScene(carouselHiddenScene);
    } else if (activeScene === driveAnimation) {
        driveVideo.pause();
        showScene(homepage);
    }
});

