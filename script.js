document.getElementById("contactForm").addEventListener("submit",function(e){

  e.preventDefault()
  const name=document.getElementById("name").value
const email=document.getElementById("email").value
const message=document.getElementById("message").value
const formMsg=document.querySelector("#formMsg")
if(email===""||name==""||message===""){
  formMsg.style.color="red"
  formMsg.innerText="please fill all the field"}
else{
  formMsg.style.color="green"
  formMsg.textContent=name+" your message sent successfully!,Thank you"
  document.getElementById("contactForm").reset()
}
}
  )