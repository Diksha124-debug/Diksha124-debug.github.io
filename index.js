
document.querySelector(".burger").addEventListener("click",()=>
{
    console.log("clicked");
    document.querySelector(".burger").style.display = "flex";
     document.querySelector(".flx-phone").classList.toggle("active");
     if(document.querySelector(".flx-phone").classList.contains("active"))
     {
         document.querySelector(".burger").style.display = "none";
          document.querySelector(".cross").style.display = "flex";

     }
     else{
        document.querySelector(".burger").style.display = "flex";
          document.querySelector(".cross").style.display = "none";

     }
     document.querySelector(".cross").addEventListener("click",()=>{
         document.querySelector(".flx-phone").classList.toggle("active");
          document.querySelector(".burger").style.display = "flex";
          document.querySelector(".cross").style.display = "none";
     })
    
})

