/* Configuración del ecosistema GG Optimiza. Edita aquí las rutas cuando publiques las páginas.
   activa:true  -> el acceso lleva a la ruta indicada.
   activa:false -> la página aún no existe: el acceso abre WhatsApp con un mensaje prellenado.
   Empresarial y Dedicado quedan en true porque sus páginas ya existen como carpetas hermanas
   (carpetas empresarial/ y dedicado/ junto a este index.html). Si las publicas en otra URL, cámbiala aquí. */
window.GG_CONFIG={
  rutas:{
    corporativo:'index.html',
    esencial:{url:'https://app.ggoptimiza.com/ingresar/',activa:true},
    empresarial:{url:'https://pymes.ggoptimiza.com/ingresar/',activa:true},
    dedicado:{url:'dedicado/index.html',activa:true}
  },
  nombres:{esencial:'Esencial',empresarial:'VaBien Empresarial',dedicado:'VaBien Dedicado'},
  contacto:{whatsapp:'593963545517',visible:'0963 545 517',correo:'global@ggoptimiza.com'}
};
