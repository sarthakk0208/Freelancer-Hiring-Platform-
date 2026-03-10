// REGISTER
function registerUser(){
    let name = document.getElementById("registerName").value.trim();
    let email = document.getElementById("registerEmail").value.trim();
    let password = document.getElementById("registerPassword").value;

    if(!name || !email || !password){
        alert("All fields are required");
        return;
    }

    localStorage.setItem("name", name);
    localStorage.setItem("email", email);
    localStorage.setItem("password", password);

    alert("Registration Successful");
    window.location = "login.html";
}

// LOGIN
function loginUser(){
    let email = document.getElementById("loginEmail").value.trim();
    let password = document.getElementById("loginPassword").value;

    if(email === localStorage.getItem("email") && password === localStorage.getItem("password")){
        alert("Login Successful");
        window.location = "dashboard.html";
    } else {
        alert("Invalid Login");
    }
}

// APPLY PROJECT
function applyProject(project){
    alert("Applied for " + project);
    let list = document.getElementById("myProjects");
    if(!list) return;
    let item = document.createElement("div");
    item.className = "project-card";
    item.innerHTML = `<h3>${project}</h3><p>Applied</p>`;
    list.appendChild(item);
}

// REVIEWS
function submitReview(){
    let ratingInput = document.getElementById("rating");
    let reviewInput = document.getElementById("reviewText");
    if(!ratingInput || !reviewInput) return;

    let rating = parseInt(ratingInput.value);
    let review = reviewInput.value.trim();
    if(!rating || !review){
        alert("Please provide both rating and review");
        return;
    }

    let reviews = JSON.parse(localStorage.getItem("reviews")) || [];
    reviews.push({rating, review});
    localStorage.setItem("reviews", JSON.stringify(reviews));
    displayReviews();
    ratingInput.value = "";
    reviewInput.value = "";
}

function displayReviews(){
    let reviewList = document.getElementById("reviewList");
    if(!reviewList) return;
    let reviews = JSON.parse(localStorage.getItem("reviews")) || [];
    reviewList.innerHTML = "";
    reviews.forEach(r=>{
        reviewList.innerHTML += `<div class="review-card">
            <div class="stars">${'★'.repeat(r.rating)}${'☆'.repeat(5-r.rating)}</div>
            <p>${r.review}</p>
        </div>`;
    });
}
displayReviews();

// CHAT
const sendBtn = document.getElementById('sendBtn');
if(sendBtn){
    const input = document.getElementById('messageInput');
    const chatBox = document.getElementById('chatBox');
    const clientReplies = ["Okay, noted!", "Sounds good, when will you start?", "Thanks for the update.", "Please keep me posted."];

    sendBtn.addEventListener('click', () => {
        if(input.value.trim() === '') return;
        const msg = document.createElement('div');
        msg.className = 'message freelancer';
        msg.textContent = input.value;
        chatBox.appendChild(msg);
        input.value = '';
        chatBox.scrollTop = chatBox.scrollHeight;

        setTimeout(() => {
            const reply = document.createElement('div');
            reply.className = 'message client';
            reply.textContent = clientReplies[Math.floor(Math.random()*clientReplies.length)];
            chatBox.appendChild(reply);
            chatBox.scrollTop = chatBox.scrollHeight;
        }, 1000);
    });
}