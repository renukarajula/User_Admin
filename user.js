async function displayData() {
    let res=await fetch("https://user-admin-dwdk.onrender.com/student")
    try {
        if(!res.ok){
            throw new Error("Data Not Getting");
            
        }
        let data=await res.json();
        showdata(data)
    } catch (error) {
        console.log(error)
    }
}

let container = document.getElementById("container");

function showdata(data){
    data.forEach(ele => {
        let item = document.createElement("div");

        item.className = "card";   // Add this line

        item.innerHTML = `
            <img src="${ele.image}">
            <p><b>${ele.name}</b></p>
        `;

        container.appendChild(item);
    });
}

addEventListener("DOMContentLoaded", displayData)