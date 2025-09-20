      function EnviarNombre() {
        var nombre = document.getElementById("Nombre").value
        document.getElementById("Mensaje").innerHTML = "¡Hola, " + nombre + "!";
      }
      function Enviarcafe1() {
        var nombre = document.getElementById("Nombre").value;
        var nombre1 = nombre;
        var numero = "5491153194250"; 
        var mensaje = "Hola, quiero un cafe con leche porfavor a nombre de: " + nombre1; 
        var url = "https://wa.me/" + numero + "?text=" + encodeURIComponent(mensaje);
        window.open(url, "_blank");  
    }
      function Enviarcafe2() {
        var nombre = document.getElementById("Nombre").value;
        var nombre1 = nombre;
        var numero = "5491153194250"; 
        var mensaje = "Hola, quiero un capuchino porfavor a nombre de: " + nombre1; 
        var url = "https://wa.me/" + numero + "?text=" + encodeURIComponent(mensaje);   
        window.open(url, "_blank");  
    }
      function Enviarcafe3() {
        var nombre = document.getElementById("Nombre").value;
        var nombre1 = nombre;
        var numero = "5491153194250"; 
        var mensaje = "Hola, quiero un cafe de kitkat porfavor a nombre de: " + nombre1; 
        var url = "https://wa.me/" + numero + "?text=" + encodeURIComponent(mensaje);   
        window.open(url, "_blank");  
    }