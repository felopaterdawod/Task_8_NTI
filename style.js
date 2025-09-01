    function toggleImage()
    {
      var img = document.getElementById("slider");
      if (img.src.includes("img1.jpg")) {
        img.src = "img2.jpg";
      } 
      else {
        img.src = "img1.jpg";
      }
    }





    var users = [];

    function adduser()
    {
      var name = document.getElementById("name").value;
      var email = document.getElementById("email").value;
      
      var user = {
        name: name,
        email: email

      };

      users.push(user);




    }
