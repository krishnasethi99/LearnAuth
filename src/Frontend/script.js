// ======================================
// DOM ELEMENTS
// ======================================

const analyseBtn = document.getElementById("analyseBtn");
const searchBtn = document.getElementById("searchBtn");

const videoURL = document.getElementById("videoURL");
const topicInput = document.getElementById("topicInput");

const progressFill = document.getElementById("progressFill");
const score = document.getElementById("score");
const classification = document.getElementById("classification");
const summaryText = document.getElementById("summaryText");

const recommendationList = document.getElementById("recommendationList");

// Modal
const modal = document.getElementById("videoModal");
const closeBtn = document.querySelector(".close");

const modalTitle = document.getElementById("modalTitle");
const modalChannel = document.getElementById("modalChannel");
const modalLink = document.getElementById("modalLink");
const modalSummary = document.getElementById("modalSummary");

const clarityScore = document.getElementById("clarityScore");
const depthScore = document.getElementById("depthScore");
const engagementScore = document.getElementById("engagementScore");
const promotionScore = document.getElementById("promotionScore");


// ======================================
// DEMO DATA
// Remove this after connecting backend
// ======================================

const demoVideos = [

{
    title:"Machine Learning Explained Simply",
    channel:"freeCodeCamp",
    rating:92,
    clarity:9,
    depth:8,
    engagement:9,
    promotion:2,
    summary:"A beginner-friendly explanation of Machine Learning concepts with practical examples.",
    url:"https://youtube.com"
},

{
    title:"Introduction to Neural Networks",
    channel:"StatQuest",
    rating:88,
    clarity:9,
    depth:9,
    engagement:8,
    promotion:1,
    summary:"An easy-to-follow guide explaining how neural networks work.",
    url:"https://youtube.com"
},

{
    title:"Learn Python in One Video",
    channel:"Programming with Mosh",
    rating:95,
    clarity:10,
    depth:9,
    engagement:9,
    promotion:2,
    summary:"Complete beginner Python tutorial with examples.",
    url:"https://youtube.com"
}

];


// ======================================
// ANALYSE BUTTON
// ======================================

analyseBtn.addEventListener("click", ()=>{

    const url = videoURL.value.trim();

    if(url===""){

        alert("Please paste a YouTube URL.");

        return;

    }

    // =====================================
    // BACKEND INTEGRATION
    // =====================================

    /*
    fetch("/api/analyse",{

        method:"POST",

        headers:{
            "Content-Type":"application/json"
        },

        body:JSON.stringify({

            url:url

        })

    })

    .then(res=>res.json())

    .then(data=>{

        updateAnalysis(data);

    });

    */

    // Demo

    updateAnalysis({

        score:91,
        classification:"Highly Educational",
        summary:"This video explains concepts clearly, contains useful examples and only minimal promotional content."

    });

});


// ======================================
// UPDATE ANALYSIS
// ======================================

function updateAnalysis(data){

    progressFill.style.width = data.score + "%";

    score.innerText = data.score + " / 100";

    classification.innerText = data.classification;

    summaryText.innerText = data.summary;

}



// ======================================
// SEARCH BUTTON
// ======================================

searchBtn.addEventListener("click",()=>{

    const topic = topicInput.value.trim();

    if(topic===""){

        alert("Enter a topic.");

        return;

    }

    // =====================================
    // BACKEND
    // =====================================

    /*
    fetch("/api/search?topic="+topic)

    .then(res=>res.json())

    .then(data=>{

        createRecommendationCards(data);

    });

    */

    // Demo

    createRecommendationCards(demoVideos);

});




// ======================================
// CREATE RECOMMENDATION CARDS
// ======================================

function createRecommendationCards(videos){

    recommendationList.innerHTML="";

    videos.forEach(video=>{

        const card=document.createElement("div");

        card.className="video-card";

        card.innerHTML=`

            <div>

                <h4>${video.title}</h4>

                <p>⭐ ${video.rating}/100</p>

            </div>

            <i class="fa-solid fa-chevron-right"></i>

        `;

        card.addEventListener("click",()=>{

            openModal(video);

        });

        recommendationList.appendChild(card);

    });

}



// ======================================
// OPEN MODAL
// ======================================

function openModal(video){

    modal.style.display="flex";

    modalTitle.innerText=video.title;

    modalChannel.innerText=video.channel;

    modalSummary.innerText=video.summary;

    modalLink.href=video.url;

    clarityScore.innerText=video.clarity+"/10";

    depthScore.innerText=video.depth+"/10";

    engagementScore.innerText=video.engagement+"/10";

    promotionScore.innerText=video.promotion+"/10";

}



// ======================================
// CLOSE MODAL
// ======================================

closeBtn.addEventListener("click",()=>{

    modal.style.display="none";

});


window.addEventListener("click",(e)=>{

    if(e.target===modal){

        modal.style.display="none";

    }

});



// ======================================
// OPTIONAL
// ENTER KEY SUPPORT
// ======================================

videoURL.addEventListener("keypress",(e)=>{

    if(e.key==="Enter"){

        analyseBtn.click();

    }

});

topicInput.addEventListener("keypress",(e)=>{

    if(e.key==="Enter"){

        searchBtn.click();

    }

});



// ======================================
// FUTURE BACKEND FUNCTIONS
// ======================================

/*

function analyseVideo(url){

    // Call backend

}


function searchVideos(topic){

    // Call backend

}


function loadVideoDetails(videoId){

    // Call backend

}

*/
createRecommendationCards(demoVideos);