async function fetchData() {
    let res = await fetch("https://user-admin-dwdk.onrender.com/student");
    try {
        if (!res.ok) {
            throw new Error("Data not fetching");

        }
        let data = await res.json();
        showdata(data);
    } catch (error) {
        console.log(error);
    }
}

function showdata(data) {
    let container = document.getElementById("container")
    let item = document.createElement("div");
 item.innerHTML= data.map((student) => {
        return `
        <div class="card">
    <img src="${student.image}">
    <p><b>ID:</b> ${student.id}</p>
    <p><b>Name:</b> ${student.name}</p>

    <button class="delete" id="delete${student.id}">
        Delete
    </button>

    <button class="edit" id="edit${student.id}">
        Edit
    </button>
</div>
        `

    }).join("");
    
    container.appendChild(item);
data.forEach(student => {
    let deletebtn=document.getElementById(`delete${student.id}`)
    let editbtn=document.getElementById(`edit${student.id}`)
    deletebtn.onclick=()=>{
        deleteData(student.id);
    }
    editbtn.onclick=()=>{
        editData(student.id)
    }
    
});


}
//Deleting the Data
async function deleteData(id) {
    let res=await fetch(`https://user-admin-dwdk.onrender.com/student/${id}`,{"method":"DELETE"})
    try {
        if(!res.ok){
            throw new Error("Data Not Deleted");
            
        }
        alert("data Deleted")
    } catch (error) {
        
    }
}

//editing the data

async function editData(id) {
    let studentId=document.getElementById("id");
    let stName=document.getElementById("name");
    let image=document.getElementById("image")
    let res=await fetch(`https://user-admin-dwdk.onrender.com/student/${id}`)
    try {
        if(!res.ok){
            throw new Error("Data not getting in inputfields");
            
        }
        let data=await res.json();
        studentId.value=data.id;
        stName.value=data.name;
        image.value=data.image

    } catch (error) {
        console.log(error)
    }
}




//save data

async function savedata(){
   let studentId=document.getElementById("id").value;
   let name=document.getElementById("name").value;
   let image=document.getElementById("image").value;

   let obj={
    "name":name,
    "image":image
   }

   let StudentMethod=studentId?"PUT":"POST";
   const URL=studentId?`https://user-admin-dwdk.onrender.com/student/${studentId}`:"https://user-admin-dwdk.onrender.com/student"

   let res=await fetch(URL,{
    "method":StudentMethod,
    "headers":{
        "Content-Type":"application/json"
    },
    "body":JSON.stringify(obj)
   })
   try {
    if(!res.ok){
        throw new Error("Data Not Updated");
        
    }
    alert("data Updated Successfully")
   } catch (error) {
    
   }


}






addEventListener("DOMContentLoaded", fetchData)