
function Contact({name,phone,address,Email}){
 
    return (
         <>
         <h1>Contact Details:</h1>
         <ul>
            Name:<li>{name}</li>
            Mobile:<li>{phone}</li>
            Address:<li>{address}</li>
            Email:<li>{Email}</li>
         </ul>
        </>
       
    )
}

export default Contact;