document.body.style,backgroundColor="blue"
// let mm=document.getElementById("p");
// mm.innerHTML="mariram"
// mm.style.color="red"
// mm.style.backgroundColor="blue"
// let kol=document.getElementsByClassName("mp")[0];
// kol.innerHTML="hi in my wapsid"
// let imges1=document.images[0]
// imges1.style.wtdth="400px"
// imges1.style.height="400px"
// imges1.style.borderRadius="30px"
// let imges2=document.images[1]
// imges2.style.borderRadius="30px"
// let imges3=document.images[2]
// imges3.style.borderRadius="30px"

// imges3.src="ll.jpeg"

// let links1=document.links[0]
// links1.style.fontSize="50px"
//  links1.style.color="red"
// let links2=document.links[1]
// links2.style.fontSize="50px"
// links2.style.color="green"
// let links3=document.links[2]
// links3.style.fontSize="50px"
// links3.innerHTML="facebook"

// links3.href="file:///C:/Users/N/Desktop/New%20folder%20(5)/index.html"





// function create(){
//     let imges=document.createElement("img")
// document.body.appendChild(imges)
// imges.src="WhatsApp Image 2025-10-04 at 2.21.26 PM.jpeg"
// imges.style.width="200px"
// imges.style.height="200px"


// let h1=document.createElement("h1")
// document.body.appendChild(h1)
// h1.innerHTML="The best cameras in the world"
// let text=document.createTextNode("text")
// h1.appendChild( text)

// let links=document.createElement("links")
// document.body.appendChild(links)
// links.href="https://www.google.com/"
// imges.style.width="200px"
// imges.style.height="200px"

// let links2=document.createElement("links2")
// document.body.appendChild(links2)
// links2.href="https://www.YouTube.com/"
// imges.style.width="200px"
// imges.style.height="200px"
// }




function create() {
 
    let imges = document.createElement("img");
    imges.src = "WhatsApp Image 2025-10-04 at 2.21.26 PM.jpeg";
    imges.style.width = "200px";
    imges.style.height = "200px";
    document.body.appendChild(imges);

        let imges2= document.createElement("img");
    imges2.src = "WhatsApp Image 2025-10-04 at 2.21.26 PM (1).jpeg";
    imges2.style.width = "200px";
    imges2.style.height = "200px";
    document.body.appendChild(imges2);

    let h1 = document.createElement("h1");
    h1.textContent = "The best cameras in the world"; 
    document.body.appendChild(h1);

  
    let link1 = document.createElement("a");
    link1.href = "https://www.youtube.com/";
    link1.textContent = "Google";  
    link1.style.display = "block"; 
    link1.style.fontSize="40px"
    document.body.appendChild(link1);

   
    let link2 = document.createElement("a");
    link2.href = "https://www.youtube.com/";
    link2.textContent = "YouTube";
    link2.style.display = "block";
      link2.style.fontSize="40px"
    document.body.appendChild(link2);
}



