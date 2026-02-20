let inputEl = document.querySelector("#urlInput");
let saveBtn = document.querySelector("#saveButton");
let ulEl = document.querySelector("#ul");
let deleteBtn = document.querySelector("#deleteButton");
let tabBtn = document.querySelector("#tabButton");

 let myLeads = [];


 tabBtn.addEventListener("click", function() { 
    chrome.tabs.query({active: true, currentWindow: true}, function(tabs) {
        myLeads.push(tabs[0].url); // push the url of the active tab to myLeads array
        // since only one tab should be active and in the current window at once
        // the return variable should only have one entry
        localStorage.setItem("myLeads", JSON.stringify(myLeads));
         renderLeads(myLeads);
      
    }); 
  
  })


 deleteBtn.addEventListener("dblclick", function(){
    console.log("Delete Button Clicked");
    localStorage.clear();
    myLeads = [];
    renderLeads(myLeads);
  })

 let leadsFromLocalStorage = JSON.parse(localStorage.getItem("myLeads")); // get leads from local storage and store in a variable
 console.log(leadsFromLocalStorage); // to check if we are getting data from local storage or not



 if(leadsFromLocalStorage) {
    myLeads = leadsFromLocalStorage; // if we are getting data from local storage then assign it to myLeads  array 
    renderLeads(myLeads);
  }


    console.log(inputEl);
    console.log(saveBtn);

 saveBtn.addEventListener("click", function() {
    let url = inputEl.value;      console.log(url); 
    myLeads.push(url);           /* console.log(myLeads); */
    inputEl.value = "";            // Clear the input field after saving the URL    
    
    localStorage.setItem("myLeads", JSON.stringify(myLeads)); // save temporary data to the browser local storage  in string format  
    
    renderLeads(myLeads);

    console.log(localStorage.getItem("myLeads")); // to check local item works or not

    /*
    //let list = document.createAttribute("li");
    let list = document.createElement("li");// list is created tag but not value or added to dom yet
    list.innerHTML = " <a href='" + url + "' target='_blank'>" + url + "</a>";
    ulEl.appendChild(list); 
    */
   })

   function renderLeads(leads) {
         let listItems = "";
         for (let i = 0; i < leads.length; i++) {
        listItems += `<li> <a target = '_blank' href = '${leads[i]}'>${leads[i]} </a> </li> `;
              }
                 ulEl.innerHTML = listItems;
         }
