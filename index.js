function validationForm() {
    let name = document.getElementById("first_name").value
    let nic = document.getElementById("nic").value
    let email = document.getElementById("email").value
     let msg = document.getElementById("msg");

    if(name !== "Gulzaman"){
         msg.innerHTML = "Name not correct";
        msg.style.color = "red";
    }
    else if(nic !== "4410266592979"){
         msg.innerHTML = "NIC not correct";
        msg.style.color = "red";
    }
    else if(email !== "gulzamanarain77@gmail.com"){
         msg.innerHTML = "Email not correct";
        msg.style.color = "red";
    }

    else{
            msg.innerHTML = "Your application has been submitted successfully!";
        msg.style.color = "green";
    }
}