/* ===== INFORMACIÓN DE LOS AUTOS ===== */

const carsData = {

"Mazda CX-5": {
precio: "$580,000 MXN",
nuevo: "$740,000 MXN",
usado: "$450,000 a $550,000 MXN",
mensualidad: "$11,000 MXN aproximadamente",

reseña: "Uno de los modelos más populares y vendidos de la marca. Esta SUV compacta logra el equilibrio perfecto entre tamaño, agilidad, lujo y espacio familiar, siendo una opción infalible para prácticamente cualquier estilo de vida.",

caracteristicas:
"Múltiples versiones disponibles, desde opciones prácticas hasta deportivas con motor turbo.\nCajuela de gran capacidad con apertura eléctrica.\nComportamiento dinámico en curvas que brinda seguridad y diversión.\nDiseño exterior atemporal y elegante."
},

"Mazda MX-5 Kizuna": {
precio: "$540,000 MXN",
nuevo: "$590,000 MXN",
usado: "$450,000 a $500,000 MXN",
mensualidad: "$10,500 MXN aproximadamente",

reseña: "Un convertible icónico (roadster) que ofrece una experiencia de conducción pura, emocionante y al aire libre. La edición especial Kizuna destaca por combinaciones de colores exclusivas (como su característica capota azul) y un enfoque total en la conexión perfecta entre el conductor y el auto.",

caracteristicas:
"Motor de 2.0 litros con tracción trasera que garantiza un manejo sumamente divertido.\nTecho de lona (Soft Top) con detalles exclusivos de accionamiento manual rápido y sencillo.\nDiseño ultra ligero con una distribución de peso perfecta (50:50).\nAcabados interiores premium específicos de esta edición especial."
},

"Mazda Demio": {
precio: "$310,000 MXN",
nuevo: "$360,000 MXN",
usado: "$180,000 a $250,000 MXN",
mensualidad: "$4,500 MXN aproximadamente",

reseña: "Es el compañero ideal para la movilidad urbana gracias a su diseño compacto, agilidad y gran eficiencia de combustible. Se destaca en su segmento por ofrecer un manejo divertido y un interior funcional con acabados de calidad.",

caracteristicas:
"Motor eficiente: Equipado comúnmente con un motor de 1.3L o 1.5L que prioriza el ahorro de gasolina en ciudad.\nDiseño compacto: Sus dimensiones facilitan el estacionamiento y la maniobrabilidad en calles estrechas o tráfico denso.\nSeguridad: Incluye de serie bolsas de aire frontales y, en versiones equipadas, sistemas de frenado ABS con EBD.\nInterior versátil: Cuenta con asientos traseros que pueden deslizarse para ajustar el espacio de carga o de pasajeros según se necesite.",
},

"Mazda 6 2017": {
precio: "$345,900 MXN",
nuevo: "$450,000 MXN",
usado: "$195,000 a $245,000 MXN",
mensualidad: "$4,800 MXN aproximadamente",

reseña: "Un sedán mediano que destaca por su elegancia y presencia imponente, diseñada bajo la filosofía KODO. Es reconocido por ofrecer una experiencia de manejo dinámica y deportiva sin perder el enfoque familiar, con una cabina silenciosa y materiales que se sienten de un segmento superior.",

caracteristicas:
"Motor SKYACTIV-G de 2.5L que entrega 188 hp, ofreciendo un excelente balance entre potencia y consumo.\nSistema de control G-Vectoring para una conducción más suave y precisa en curvas.\nEquipamiento de seguridad completo con 6 bolsas de aire, frenos ABS y control de estabilidad de serie.\nPantalla táctil a color con sistema Mazda Connect y botón multicomando.",
},

"Mazda CX-30": {
precio: "$460,000 MXN",
nuevo: "$535,000 MXN",
usado: "$360,000 a $420,000 MXN",
mensualidad: "$8,900 MXN aproximadamente",

reseña: "Una SUV crossover que combina perfectamente las dimensiones compactas para la ciudad con la elegancia y el espacio de un vehículo de gama superior.",

caracteristicas:
"Motor 2.5L con respuesta ágil y opción de tracción integral (i-ACTIV AWD).\nInteriores con materiales premium y un enfoque total en la ergonomía del conductor.\nPantalla central de infoentretenimiento de alta resolución con conectividad para smartphones.\nEquipado con sistemas de seguridad avanzada i-ACTIVSENSE, incluyendo control de crucero adaptativo.",
},

"Mazda CX-90 2025": {
precio: "$1,011,900 MXN",
nuevo: "$1,058,000 MXN",
usado: "$735,000 a $840,000 MXN",
mensualidad: "$14,700 a $15,700 MXN aproximadamente",

reseña: "La SUV más grande y lujosa de Mazda hasta la fecha, diseñada para familias que no quieren sacrificar potencia por espacio. Con tres filas de asientos y un interior que utiliza materiales de altísima calidad (como piel Nappa), compite directamente con marcas de lujo europeas.",

caracteristicas:
"Motor potente: Motor de 6 cilindros en línea de 3.3L Turbo que genera hasta 340 hp.\nTecnología Híbrida: Cuenta con tecnología Mild-Hybrid (MHEV) para optimizar el consumo de combustible y reducir emisiones.\nCapacidad Familiar: Espacio para llevar hasta 7 u 8 pasajeros cómodamente, dependiendo de la configuración de asientos.\nTracción Integral: Equipada con tracción i-ACTIV AWD de serie para un mejor control en cualquier terreno."
},

"Mazda 3 Sedán 2025": {
precio: "$450,000 MXN",
nuevo: "$580,000 MXN",
usado: "$400,000 a $460,000 MXN",
mensualidad: "$9,500 MXN aproximadamente",

reseña: "El sedán compacto por excelencia para quienes buscan sofisticación. La versión 2025 pule aún más las líneas clásicas de la marca, ofreciendo un perfil maduro, elegante y un confort de marcha excepcional para viajes largos o trayectos ejecutivos.",

caracteristicas:
"Habitáculo minimalista con materiales suaves al tacto y opciones en piel.\nMotores eficientes de 2.5 litros.\nPaquete completo de asistencias avanzadas a la conducción (ADAS).\nRines de aluminio de gran tamaño y faros de proyección LED."
},

"Mazda CX-50": {
precio: "$818,900 MXN",
nuevo: "$837,900 MXN",
usado: "$580,000 a $675,000 MXN",
mensualidad: "$12,200 MXN aproximadamente",

reseña: "Diseñada para quienes aman la aventura sin sacrificar la elegancia. Es una SUV robusta con capacidades off-road reales, pero que mantiene una cabina sofisticada y materiales de alta gama.",

caracteristicas:
"Motor 2.5L Turbo de gran potencia para rebases y terrenos difíciles.\nSistema i-ACTIV AWD de serie que se adapta automáticamente a diferentes superficies.\nSelector de modos de manejo Mi-Drive (Normal, Sport y Off-Road).\nDiseño (Outdoor) con guardabarros ensanchados y rieles de techo reforzados."
},

"Mazda 5": {
precio: "Descontinuado",
nuevo: "Descontinuado",
usado: "$150,000 a $200,000 MXN",
mensualidad: "$4,200 MXN aproximadamente",

reseña: "es un modelo descontinuado, la Mazda 5 sigue siendo una joya en el mercado de usados. Es una mini-minivan que combina la practicidad de un vehículo familiar con el tamaño y la facilidad de estacionamiento de un sedán compacto.",

caracteristicas:
"Puertas traseras corredizas ideales para espacios de estacionamiento reducidos.\nCapacidad para hasta seis pasajeros distribuidos en tres filas.\nCapacidad para hasta seis pasajeros distribuidos en tres filas.\nConfiguración interior modular para ampliar el espacio de carga."
},

"Mazda MX-30": {
precio: "$799,000 MXN",
nuevo: "$$830,000 MXN",
usado: "$550,000 a $620,000 MXN",
mensualidad: "$11,500 MXN aproximadamente",

reseña: "El primer vehículo 100% eléctrico de Mazda que redefine la movilidad sustentable con un diseño audaz y futurista. Destaca por sus exclusivas puertas de (estilo libre) sin pilar central y un interior que utiliza materiales ecológicos como corcho natural.",

caracteristicas:
"Motor eléctrico síncrono que ofrece una aceleración suave, silenciosa y lineal.\nPantalla táctil exclusiva para el control del climatizador y consola central flotante.\nInterior artesanal con materiales reciclados de alta calidad y detalles en corcho.\nEquipamiento de seguridad i-Activsense de última generación con frenado autónomo."
},

"Mazda 2 Hybrid": {
precio: "$360,000 MXN",
nuevo: "$390,000 MXN",
usado: "$310,000 a $340,000 MXN",
mensualidad: "$6,800 MXN aproximadamente.",

reseña: "La variante híbrida del Mazda 2 lleva la eficiencia al siguiente nivel. Es un automóvil pensado para quienes buscan reducir su huella de carbono y maximizar el rendimiento de gasolina en la ciudad, manteniendo la estética elegante de la marca.",

caracteristicas:
"Sistema de propulsión Mild-Hybrid (motor de combustión con asistencia eléctrica).\nExcelente rendimiento por litro y reducción significativa de emisiones.\nSistemas avanzados de seguridad activa.\nDistintivos ecológicos que facilitan la circulación diaria en grandes ciudades."
},

"Mazda 2 2023": {
precio: "$310,000 MXN",
nuevo: "$360,000 MXN",
usado: "$250,000 a $280,000 MXN",
mensualidad: "$5,500 MXN aproximadamente",

reseña: "Este vehículo subcompacto es la opción perfecta para la ciudad gracias a su agilidad y tamaño práctico. Destaca en su segmento por ofrecer una sensación de manejo deportiva y una cabina con acabados muy superiores a los de su competencia directa.",

caracteristicas:
"Motor eficiente de 1.5 litros que prioriza el ahorro de combustible.\nSuspensión deportiva y bien ajustada para la ciudad.\nIluminación exterior con faros LED.\nPantalla central con conectividad para Apple CarPlay y Android Auto."
},

"Mazda 6 2021": {
precio: "$550,000 MXN",
nuevo: "$680,000 MXN",
usado: "$420,000 a $490,000 MXN",
mensualidad: "$10,200 MXN aproximadamente",

reseña: "El sedán insignia de la marca que dejó una huella imborrable por su diseño espectacular y calidad de marcha. Es una opción madura y sumamente lujosa para quienes prefieren la dinámica de un auto bajo en lugar de una SUV.",

caracteristicas:
"Amplio espacio interior con asientos ventilados y calefactables.\nOpciones de motorización que incluyen un potente bloque turbo de 2.5 litros.\nDiseño exterior imponente y perfil aerodinámico.\nAcabados interiores que compiten directamente con sedanes europeos premium."
},

"Mazda BT-50": {
precio: "$750,000 MXN",
nuevo: "$850,000 MXN",
usado: "$550,000 a $650,000 MXN",
mensualidad: "$13,500 MXN aproximadamente.",

reseña: "La apuesta de Mazda para el trabajo rudo y la aventura. Es una pickup mediana que combina la rudeza y capacidad de carga necesarias para el trabajo pesado con el refinamiento visual que caracteriza a la marca japonesa.",

caracteristicas:
"Motores turbodiésel de alto torque para superar terrenos difíciles.\nOpciones de tracción 4x4 y batea de carga de gran capacidad.\nCabina doble espaciosa.\nComodidades tecnológicas y de confort superiores al estándar de vehículos de trabajo."
},

"Mazda CX-70": {
precio: "$996,900 MXN",
nuevo: "$1,038,000 MXN",
usado: "$699,000 a $765,000 MXN.",
mensualidad: "$14,000 MXN aproximadamente",

reseña: "Es la SUV más novedosa de Mazda, diseñada para quienes buscan el lujo y la potencia de la CX-90 pero en un formato más deportivo de dos filas y cinco asientos. Destaca por su imponente presencia, acabados interiores de categoría premium y un motor de seis cilindros que ofrece un manejo excepcionalmente dinámico y refinado.",

caracteristicas:
"Motor 3.3L Turbo de 6 cilindros en línea con tecnología Mild-Hybrid (MHEV) que entrega hasta 280 hp.\nCabina espaciosa para 5 pasajeros, optimizando al máximo el espacio de la cajuela para equipaje voluminoso.\nTracción integral i-ACTIV AWD con selector de modos de manejo Mi-Drive (Normal, Sport, Off-Road y Towing).\nPantalla de infoentretenimiento de gran tamaño e integración completa del sistema de seguridad i-ACTIVSENSE."
},

"Mazda 2 Sedán": {
precio: "$310,000 MXN",
nuevo: "$360,000 MXN.",
usado: "$260,000 a $290,000 MXN.",
mensualidad: "$5,800 MXN aproximadamente.",

reseña: "Una alternativa sumamente práctica y elegante al formato hatchback. Este sedán subcompacto es excelente para quienes necesitan la economía y facilidad de manejo del Mazda 2, pero requieren mayor espacio en la cajuela para viajes o uso diario.",

caracteristicas:
"Motor 1.5 litros de excelente rendimiento de combustible.\nCajuela amplia que mejora la versatilidad para familias o viajes.\nSilueta alargada que le otorga un perfil más formal.\nExcelente nivel de insonorización en la cabina."
},

"Mazda 3 Hatchback 2022": {
precio: "$480,000 MXN",
nuevo: "$620,000 MXN",
usado: "$380,000 a $450,000 MXN",
mensualidad: "$8,900 MXN aproximadamente",

reseña: "Este modelo es una obra de arte en movimiento. Su diseño agresivo y deportivo roba miradas en la calle, mientras que su cabina envuelve al conductor en un ambiente de lujo y tecnología. Es el auto ideal para el entusiasta del volante.",

caracteristicas:
"Disponibilidad de motor 2.5 litros y versión turbo de alto desempeño.\nCarrocería deportiva con líneas fluidas y aerodinámicas.\nSistema de audio de alta fidelidad y panel de instrumentos digital.\nislamiento acústico de nivel premium."
},

};



/* ===== EVENTOS DEL MOUSE ===== */

const cards = document.querySelectorAll(".card");

cards.forEach(card => {

card.addEventListener("mouseover", () => {
card.style.backgroundColor = "#333";
card.style.transform = "scale(1.05)";
});

card.addEventListener("mouseout", () => {
card.style.backgroundColor = "#1c1c1c";
card.style.transform = "scale(1)";
});

});


/* ===== MODAL ===== */

const modal = document.getElementById("carModal");
const modalImg = document.getElementById("modalImg");
const modalTitle = document.getElementById("modalTitle");
const modalDesc = document.getElementById("modalDesc");
const closeModal = document.getElementById("closeModal");


/* ===== CLICK EN AUTO ===== */
cards.forEach(card => { 
card.addEventListener("click", () => { 

const title = card.querySelector("h3").innerText.trim();
const img = card.querySelector("img").src; 
const info = carsData[title]; 

if(!info) return; 

modalImg.src = img; 
modalTitle.innerText = title; 
modalPrice.innerText = info.precio; 
modalNew.innerText = info.nuevo; 
modalUsed.innerText = info.usado; 
modalMonth.innerText = info.mensualidad; 
modalReview.innerText = info.reseña; 
modal.style.display = "flex";
modalFeatures.innerHTML = "<ul>" + 
info.caracteristicas
.split("\n")
.map(item => `<li>${item}</li>`)
.join("") 
+ "</ul>";

});

});


/* ===== CERRAR MODAL ===== */

closeModal.addEventListener("click", () => {
modal.style.display = "none";
});


/* ===== BUSCADOR Y FILTROS ===== */

const searchInput = document.getElementById("searchInput");
const filterType = document.getElementById("filterType");
const filterYear = document.getElementById("filterYear");

function filterCars() {

const searchValue = searchInput.value.toLowerCase();
const typeValue = filterType.value;
const yearValue = filterYear.value;

cards.forEach(card => {

const name = card.dataset.name.toLowerCase();
const type = card.dataset.type;
const year = card.dataset.year;

let show = true;

if(searchValue && !name.includes(searchValue)){
show = false;
}

if(typeValue && type !== typeValue){
show = false;
}

if(yearValue && year !== yearValue){
show = false;
}

card.style.display = show ? "block" : "none";

});

}

/* EVENTOS */

searchInput.addEventListener("input", filterCars);
filterType.addEventListener("change", filterCars);
filterYear.addEventListener("change", filterCars);


const detailSection = document.getElementById("carDetails");

const detailImg = document.getElementById("detailImg");
const detailTitle = document.getElementById("detailTitle");
const detailPrice = document.getElementById("detailPrice");
const detailNew = document.getElementById("detailNew");
const detailUsed = document.getElementById("detailUsed");
const detailMonth = document.getElementById("detailMonth");
const detailReview = document.getElementById("detailReview");
const detailFeatures = document.getElementById("detailFeatures");

cards.forEach(card => {

card.addEventListener("click", () => {

const title = card.querySelector("h3").innerText;
const img = card.querySelector("img").src;

const info = carsData[title];

if(!info) return;

detailImg.src = img;
detailTitle.innerText = title;
detailPrice.innerText = info.precio;
detailNew.innerText = info.nuevo;
detailUsed.innerText = info.usado;
detailMonth.innerText = info.mensualidad;
detailReview.innerText = info.reseña;
detailFeatures.innerHTML = "<ul>" + 
info.caracteristicas
.split("\n")
.map(item => `<li>${item}</li>`)
.join("") 
+ "</ul>";

detailSection.style.display="block";

window.scrollTo({
top: detailSection.offsetTop-100,
behavior:"smooth"
});

});

});

const modalPrice = document.getElementById("modalPrice");
const modalNew = document.getElementById("modalNew");
const modalUsed = document.getElementById("modalUsed");
const modalMonth = document.getElementById("modalMonth");
const modalReview = document.getElementById("modalReview");
const modalFeatures = document.getElementById("modalFeatures");

const btnConsultar = document.getElementById("btnConsultar");




document.addEventListener("DOMContentLoaded", () => {

  const btnConsultar = document.getElementById("btnConsultar");
  const formContainer = document.getElementById("formContainer");
  const formTitle = document.getElementById("formTitle");
  const cerrarForm = document.getElementById("cerrarForm");
  const cerrarBtn = document.getElementById("cerrarBtn");

  /* 🔥 ABRIR FORMULARIO */
  if (btnConsultar) {
    btnConsultar.addEventListener("click", () => {
      formContainer.style.display = "flex";
      formTitle.innerText = document.getElementById("modalTitle").innerText;
    });
  }

  /* ❌ CERRAR CON X */
  if (cerrarForm) {
    cerrarForm.addEventListener("click", () => {
      formContainer.style.display = "none";
    });
  }

  /* ❌ CERRAR CON BOTÓN */
  if (cerrarBtn) {
    cerrarBtn.addEventListener("click", () => {
      formContainer.style.display = "none";
    });
  }


 const enviarBtn = document.getElementById("enviarBtn");

if (enviarBtn) {
  enviarBtn.addEventListener("click", () => {

    const nombre = document.querySelector('input[placeholder="Nombre *"]').value;
    const email = document.querySelector('input[placeholder="Email *"]').value;
    const telefono = document.querySelector('input[placeholder="WhatsApp/Teléfono"]').value;
    const mensaje = document.querySelector('textarea').value;

    const auto = document.getElementById("modalTitle").innerText;

    // VALIDACIÓN
    if (!nombre || !email || !mensaje) {
      alert("⚠️ Completa los campos obligatorios");
      return;
    }

    // MENSAJE BONITO 🚗
    const texto = `
🚗 *Solicitud de información*

👤 Nombre: ${nombre}
📧 Email: ${email}
📱 Teléfono: ${telefono}

🚘 Auto de interés: ${auto}

📝 Mensaje:
${mensaje}
`;

    // 🔥 TU NÚMERO AQUÍ
    const numero = "5217451132881";

    // ABRIR WHATSAPP
    const url = `https://wa.me/${numero}?text=${encodeURIComponent(texto)}`;
    window.open(url, "_blank");

    // LIMPIAR
    document.querySelectorAll("#formContainer input, #formContainer textarea")
      .forEach(el => el.value = "");

    document.getElementById("formContainer").style.display = "none";

  });
}

});

document.addEventListener("DOMContentLoaded", () => {

  const btnLogin = document.getElementById("btnLogin");
  const portada = document.getElementById("portada");
  const contenido = document.getElementById("contenido");

  btnLogin.addEventListener("click", () => {

    const usuario = document.getElementById("usuario").value;
    const password = document.getElementById("password").value;

    // 🔐 USUARIO Y CONTRASEÑA (puedes cambiarlo)
    const userCorrecto = "admin";
    const passCorrecto = "1234";

    if (usuario === userCorrecto && password === passCorrecto) {

      // OCULTAR PORTADA
      portada.style.display = "none";

      // MOSTRAR CONTENIDO
      contenido.style.display = "block";

      window.scrollTo({
        top: 0,
        behavior: "smooth"
      });

    } else {
      alert("❌ Usuario o contraseña incorrectos");
    }

  });

});