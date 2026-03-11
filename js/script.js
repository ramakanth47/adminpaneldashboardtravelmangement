document.addEventListener("DOMContentLoaded",function(){

 
  /* this function is for protect password */
  const loggedInUser=localStorage.getItem("loggedInUser")
  
  if(!loggedInUser && !window.location.href.includes("login.html")){
  window.location.href="login.html"
  }
  
  
  /* this function is for load bargraph */
  
  const canvas=document.getElementById("bookingsChart")
  
  if(canvas){
  
  const ctx=canvas.getContext("2d")
  
  new Chart(ctx,{
  
  type:"bar",
  
  data:{
  
  labels:["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug"],
  
  datasets:[{
  
  label:"Bookings",
  
  data:[120,190,300,250,220,310,400,380],
  
  backgroundColor:"#6c5ce7",
  
  borderRadius:5
  
  }]
  
  },
  
  options:{
  responsive:true,
  scales:{
  y:{beginAtZero:true}
  }
  }
  
  })
  
  }
  
  })
  
  
  /* this function is for open settings */
  
  function openSettings(){
  
  const modal=new bootstrap.Modal(
  document.getElementById("settingsModal")
  )
  
  modal.show()
  
  }
  
  
  /*this function is for save new password */
  
  function saveSettings(){
  
  const newPassword=document.getElementById("new-password").value.trim()
  
  if(newPassword===""){
  alert("Enter new password")
  return
  }
  
  let admin=JSON.parse(localStorage.getItem("adminUser"))
  
  admin.password=newPassword
  
  localStorage.setItem("adminUser",JSON.stringify(admin))
  
  alert("Password updated successfully")
  
  bootstrap.Modal.getInstance(
  document.getElementById("settingsModal")
  ).hide()
  
  }
  
  

  
  function logoutUser(){
  
  localStorage.removeItem("loggedInUser")
  
  window.location.href="login.html"
  
  }