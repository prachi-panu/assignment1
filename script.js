const eventForm=document.getElementById("eventForm");
const eventTitle=document.getElementById("eventTitle");
const eventDate=document.getElementById("eventDate");
const eventCategory=document.getElementById("eventCategory")
const eventDescription=document.getElementById("eventDescription");
const clearAllBtn=document.getElementById("clearAllBtn");
const addSampleBtn=document.getElementById("addSampleBtn");
const eventContainer=document.getElementById("eventContainer");
const demoContent=document.getElementById("demoContent");

const sampleEvents = 
[
    {
        title:"Web dev",
        date:"4-5-2026",
        category:"Workshop",
        description:"usd ius sijjnst j snen s"
    },
    {
        title:"Web dev2",
        date:"4-6-2026",
        category:"conference",
        description:"bds iudsfnjn s sijjnsf j snen s"
    },
]


function createEventCard(eventData){
   const card=document.createElement("div");
   card.className="event-card";


   card.innerHTML=`
   <button class="delete-btn">X</button>
   <h3>${eventData.title}</h3>
   <div>${eventData.date}</div>
   <span>${eventData.category}</span>
   <p>${eventData.description}</p>
   `
   return card;
}

function addEvent(evenData){
    const emptyState= document.querySelector(".empty-state");
    if(emptyState) emptyState.remove();

    eventContainer.appendChild(createEventCard(evenData))
}

eventForm.addEventListener("submit",(event)=>{
    event.preventDefault();
    const eventData={
        title:eventTitle.value,
        date:eventDate.value,
        category:eventCategory.value,
        description:eventDescription.value
    }

    addEvent(eventData);
    
})

clearAllBtn.addEventListener("click",()=>{
    eventContainer.innerHTML=
    <div class="empty-state">No events yet. Add your first event!</div>
})

addSampleBtn.addEventListener("click",()=>{
    sampleEvents.forEach(addEvent);
})

eventContainer.addEventListener("click",(event)=>{
       //closest use to target the closest child element of the targeted element
    const card = event.target.closest();

    if (event.target.classList.contains("delete-btn")){
        card.remove()
    }
    
    if (eventContainer.querySelector(".event-card")){
        eventContainer.innerHTML= ` <div class="empty-state">No events yet. Add your first event!</div>`
    }
})