const modulos = {
  inicio: `
    <h2>Bienvenidas a Bit Glow</h2>
    <p>
      Estamos emocionadas de presentarles nuestra innovadora propuesta para el
      cuidado de la piel: nuestros mochis exfoliantes.
    </p>
    <p>
      Son una forma única, tierna y efectiva de complementar la rutina de limpieza,
      ayudando a que la piel se sienta más suave, fresca y con una apariencia radiante.
    </p>
    <div class="highlight">
      ¡Una experiencia diferente para cuidar tu piel con brillo propio! ✨
    </div>
  `,

  equipo: `
    <h2>Nuestro equipo</h2>
    <p>
      Este grupo está conformado por Luisa Cardozo, Gabriela Rojas y María Juliana Cepeda.
    </p>
    <p>
      Como equipo, queremos presentar una propuesta creativa, femenina y juvenil que
      combine cuidado personal, diseño atractivo y una experiencia agradable para nuestras usuarias.
    </p>
    <div class="highlight">
      Creamos Bit Glow pensando en niñas y jóvenes que desean cuidar su piel de una
      manera sencilla, linda y divertida. 🎀
    </div>
  `,

  marca: `
    <h2>¿Qué significa Bit Glow?</h2>
    <p>
      Nuestro nombre, Bit Glow, está inspirado en el concepto coreano de luz o brillo.
      Elegimos este nombre porque conecta con la filosofía de la belleza coreana,
      enfocada en una piel luminosa, saludable y fresca.
    </p>
    <p>
      La palabra Glow representa ese brillo especial que queremos transmitir con nuestra marca:
      una piel con luz propia y una rutina de cuidado que se sienta bonita y especial.
    </p>
    <div class="highlight">
      Bit Glow significa brillo, frescura y cuidado en cada uso. ✨
    </div>
  `,

  producto: `
    <h2>Nuestros mochis exfoliantes</h2>
    <p>
      Los mochis exfoliantes Bit Glow son productos diseñados para ayudar a limpiar
      suavemente la piel y retirar impurezas de forma delicada.
    </p>
    <p>
      Su concepto está inspirado en los mochis por su forma tierna, suave y llamativa.
      Buscamos que el cuidado de la piel no sea aburrido, sino una experiencia agradable,
      estética y divertida.
    </p>
    <p>
      Queremos que nuestros mochis exfoliantes no solo limpien, sino que también representen
      el resultado principal que promete nuestra marca: una piel suave, fresca y con apariencia
      luminosa después de cada uso.
    </p>
  `,

  beneficios: `
    <h2>Beneficios de Bit Glow</h2>
    <p>
      Con nuestros mochis exfoliantes buscamos ofrecer una experiencia de cuidado sencilla
      y agradable.
    </p>
    <p>Algunos beneficios esperados son:</p>
    <p>
      ✨ Ayudan a dejar la piel con sensación de limpieza.<br>
      ✨ Aportan suavidad al tacto.<br>
      ✨ Complementan la rutina de cuidado facial o corporal.<br>
      ✨ Tienen una presentación juvenil, linda y diferente.<br>
      ✨ Promueven el cuidado personal de manera divertida.
    </p>
    <div class="highlight">
      Nuestro objetivo es que cada uso se sienta como un momento especial de cuidado personal. 💗
    </div>
  `,

  precios: `
    <h2>Propuesta de precios</h2>
    <p>
      Para que el producto sea accesible y atractivo para nuestro público objetivo,
      proponemos tres opciones de compra:
    </p>

    <div class="price-grid">
      <div class="price-card">
        <span class="badge">Individual</span>
        <h3>Mochi Glow</h3>
        <p>1 mochi exfoliante</p>
        <div class="price">$4.000</div>
        <p>Ideal para probar el producto.</p>
      </div>

      <div class="price-card">
        <span class="badge">Más vendido</span>
        <h3>Dúo Glow</h3>
        <p>2 mochis exfoliantes</p>
        <div class="price">$7.000</div>
        <p>Perfecto para compartir o tener uno extra.</p>
      </div>

      <div class="price-card">
        <span class="badge">Kit especial</span>
        <h3>Glow Pack</h3>
        <p>3 mochis exfoliantes</p>
        <div class="price">$10.000</div>
        <p>La mejor opción para una rutina completa.</p>
      </div>
    </div>
  `,

  cuidados: `
    <h2>Recomendaciones de uso</h2>
    <p>
      Para disfrutar mejor la experiencia Bit Glow, recomendamos usar el producto con suavidad
      y evitar frotar con fuerza.
    </p>
    <p>
      Se sugiere utilizarlo sobre la piel húmeda, realizar movimientos circulares suaves
      y enjuagar con abundante agua.
    </p>
    <p>
      No se recomienda usarlo sobre piel irritada, heridas, quemaduras o zonas sensibles.
      Si aparece molestia, se debe suspender su uso.
    </p>
    <div class="highlight">
      Importante: este producto es de uso externo y debe utilizarse con cuidado.
      Para pieles muy sensibles, es mejor hacer una pequeña prueba antes de usarlo completamente.
    </div>
  `,

  invitacion: `
    <h2>Invitación final</h2>
    <p>
      Precisamente ese concepto de brillo que buscamos en Bit Glow comunica perfectamente
      lo que nuestros mochis exfoliantes quieren lograr: una piel con sensación sana,
      fresca y luminosa.
    </p>
    <p>
      Los invitamos a probarlos y experimentar el Bit Glow ustedes mismos.
    </p>
    <div class="highlight">
      ¡✨ Te invitamos a que pruebes nuestro producto ✨! Te esperamos 🎀❤️
    </div>
  `
};

function mostrarModulo(nombre, boton) {
  document.getElementById("contenido").innerHTML = modulos[nombre];

  const botones = document.querySelectorAll(".module-buttons button");

  botones.forEach(function(btn) {
    btn.classList.remove("active");
  });

  boton.classList.add("active");
}