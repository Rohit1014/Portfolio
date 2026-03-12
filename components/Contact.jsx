import { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

function Contact() {

const [form,setForm] = useState({
name:"",
email:"",
message:""
})

const handleSubmit = async(e)=>{

e.preventDefault()

try{

await axios.post("https://portfolio-backend-1-2tnd.onrender.com/api/contact",form)

toast.success("Message Sent Successfully!")

setForm({
name:"",
email:"",
message:""
})

}catch(error){

toast.error("Error sending message")

}

}

return(

<section id="contact">

<h2>Contact Me</h2>

<form onSubmit={handleSubmit}>

<input
placeholder="Name"
value={form.name}
onChange={(e)=>setForm({...form,name:e.target.value})}
/>

<input
placeholder="Email"
value={form.email}
onChange={(e)=>setForm({...form,email:e.target.value})}
/>

<textarea
placeholder="Message"
value={form.message}
onChange={(e)=>setForm({...form,message:e.target.value})}
/>

<button type="submit">Send Message</button>

</form>

</section>

)

}

export default Contact