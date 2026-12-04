

// North Star Bakery - Contact Form

document.addEventListener("DOMContentLoaded", function () {

    const form = document.querySelector("#contact-form");

    if (!form) {

        return;

    }

    form.addEventListener("submit", function (event) {

        event.preventDefault();

        if (!form.checkValidity()) {

            form.reportValidity();

            return;

        }

        const customerName = document.querySelector("#name").value;

        alert(

            "Thank you, " + customerName +

            "! Your request has been prepared. " +

            "Please contact the bakery directly to confirm your order."

        );

        form.reset();

    });

});
