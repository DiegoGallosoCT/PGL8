"use strict";

import { parseHTML } from "./utils/parseHTML.js";
import { photoRenderer } from "./renderers/photo.js";

function main() {
  
  let photo ={
    title: "Samoyed",
    description: "A very good boy.",
    userId: 1,
    url: "https://i.ibb.co/tY1Jcnc/wlZCfCv.jpg",
    date: "15/08/2020",
  }

  let contenedor = document.getElementById("photo-details-column");
  let foto = photoRenderer.asDetails(photo);
  contenedor.appendChild(foto);
}

document.addEventListener("DOMContentLoaded", main);
