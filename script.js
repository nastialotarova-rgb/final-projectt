// Array holding data for all 5 chronological scenes
const scenes = [
    {
        date: "Stage 1: Precious Beginnings",
        headline: "A Tiny, Innocent Kitten",
        image: "cat1.jpg",
        description: "Lucifer arrived as a tiny, precious kitten, instantly making the softest pink plush blanket his absolute favorite spot."
    },
    {
        date: "Stage 2: Growing Up Fast",
        headline: "Gaining Confidence",
        image: "cat2.jpg",
        description: "As the weeks passed, Lucifer began to grow quickly, turning into a curious teenager who loved exploring the window sills."
    },
    {
        date: "Stage 3: Pure Comedy",
        headline: "The King of Dramatic Expressions",
        image: "cat3.jpg",
        description: "Lucifer developed a hilarious and unforgettable personality, constantly making funny, wide-eyed faces whenever he got caught off guard."
    },
    {
        date: "Stage 4: Strongest Bond",
        headline: "Always Better Together",
        image: "cat4.jpg",
        description: "No matter how big he gets, Lucifer remains incredibly affectionate, constantly seeking cuddles and staying right by my side."
    },
    {
        date: "Stage 5: Today's Routine",
        headline: "The Art of Ultimate Relaxation",
        image: "cat5.jpg",
        description: "Recently, Lucifer has mastered the art of relaxation, spending his afternoons lounging comfortably and showing off his absolute peak cozy form."
    }
];

// DOM Elements
const slider = document.getElementById('timeline-slider');
const sceneDate = document.getElementById('scene-date');
const sceneHeadline = document.getElementById('scene-headline');
const sceneImage = document.getElementById('scene-image');
const sceneDescription = document.getElementById('scene-description');

// Function to update the DOM with the selected scene
function updateScene(index) {
    const currentScene = scenes[index];
    
    sceneDate.innerHTML = `<em>${currentScene.date}</em>`;
    sceneHeadline.textContent = currentScene.headline;
    sceneImage.src = currentScene.image;
    sceneDescription.textContent = currentScene.description;
}

// Event listener for the range slider
slider.addEventListener('input', (event) => {
    updateScene(event.target.value);
});