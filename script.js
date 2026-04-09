

  

   {
      "id": 1,
      "title": "Fix navigation menu on mobile devices",
      "description": "The navigation menu doesn't collapse properly on mobile devices. Need to fix the responsive behavior.",
      "status": "open",
      "labels": [
        "bug",
        "help wanted"
      ],
      "priority": "high",
      "author": "john_doe",
      "assignee": "jane_smith",
      "createdAt": "2024-01-15T10:30:00Z",
      "updatedAt": "2024-01-15T10:30:00Z"
    },

    const loadCards = () => {
      fetch("https://phi-lab-server.vercel.app/api/v1/lab/issues")
        .then((res) => res.json())
        .then((json) => displayCards(json.data));
    }

const loadCard = (id) => {
   const url = `https://phi-lab-server.vercel.app/api/v1/lab/issue/${id}`
   fetch(url)
   .then((res) => res.json)
   .then((data) => displayCard(data.data)) 
    }
const displayCard = (cards){
    const cardContainer = document.getElementById('card-container');
    cardContainer.innerHTML = ''
  cards.foreach((card) =>{
    console.log(card);
    const card = document.createElement("div");
    card.innerHTML = ` <div id="card-container " class="bg-[#FBFBFB] grid grid-cols-4 p-5">
      <div class="card bg-white p-3 space-y-3">
      <div class="flex justify-between">
        <img src="B13-A5-Github-Issue-Tracker/assets/Open-Status.png" alt="">
        <p class="text-[12px] px-3 font-medium text-red-500 bg-red-100 rounded-md">${priority}</p>
    </div>
    <div>
      <h4 class="text-[14px] font-semibold">${title}</h4>
      <p class="text">${description}</p>
    </div>
    <div class="flex gap-3">
      <button class="text-red-500 bg-red-100 border-red-200 rounded-md px-3">${labels[0]}</button>
      <button class="text-[#D97706] bg-[#FFF8DB] border-[#FDE68A] rounded-md px-3">${labels[1]}</button>
    </div>
    <div>
      <p class="text">${author}</p>
      <p class="text">${createAt}</p>
    </div>
  </div>
  </div>`;
  cardContainer.append(div);
  } 
)
};  
    