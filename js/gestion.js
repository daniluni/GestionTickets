const Gestion={
  els:{},
  init(){
    this.els.pendientesList=document.getElementById('gestion-pendientes');
    this.els.historialList=document.getElementById('gestion-historial');
  },
  render(){
    this._renderPendientes();
    this._renderHistorial();
  },
  _renderPendientes(){
    const tickets=Store.getCollection('tickets');
    const solicitantes=Store.getCollection('solicitantes');
    const categorias=Store.getCollection('categorias');
    const pendientes=tickets.filter(t=>t.estado==='pendiente')
      .sort((a,b)=>b.fechaCreacion.localeCompare(a.fechaCreacion));
    if(pendientes.length===0){
      this.els.pendientesList.innerHTML='<div class="empty-state"><p>✅ No hay tickets pendientes de visación</p></div>';
      return;
    }
    this.els.pendientesList.innerHTML=pendientes.map(t=>{
      const s=solicitantes.find(s=>s.id===t.idSolicitante);
      const c=categorias.find(c=>c.id===t.idCategoria);
      const pb='prioridad-badge--'+t.prioridad;
      return '<div class="gestion-item">'+
        '<div class="gestion-item-header">'+
          '<div class="gestion-item-info">'+
            '<div class="titulo">'+Utils.escapeHtml(t.titulo)+'</div>'+
            '<div class="detalle">'+(c?'<span style="display:inline-flex;align-items:center;gap:4px"><span style="width:10px;height:10px;border-radius:2px;background:'+c.color+'"></span>'+Utils.escapeHtml(c.nombre)+'</span>':'?')+' · Solicitante: '+(s?Utils.escapeHtml(s.nombre):'?')+' · Área destino: '+Utils.escapeHtml(t.areaDestino)+' · Prioridad: <span class="prioridad-badge '+pb+'">'+t.prioridad+'</span></div>'+
            '<div class="detalle" style="margin-top:4px">'+Utils.escapeHtml(t.descripcion)+'</div>'+
          '</div>'+
        '</div>'+
        '<textarea class="gestion-comentario" placeholder="Comentario al visar..." id="comentario-'+t.id+'"></textarea>'+
        '<div style="display:flex;gap:var(--space-sm)">'+
          '<button class="btn btn--success btn--sm" data-aprobar="'+t.id+'">✅ Aprobar</button>'+
          '<button class="btn btn--danger btn--sm" data-rechazar="'+t.id+'">❌ Rechazar</button>'+
        '</div>'+
      '</div>';
    }).join('');
    this.els.pendientesList.querySelectorAll('[data-aprobar]').forEach(btn=>{
      btn.addEventListener('click',()=>this._visar(btn.dataset.aprobar,'aprobado'));
    });
    this.els.pendientesList.querySelectorAll('[data-rechazar]').forEach(btn=>{
      btn.addEventListener('click',()=>this._visar(btn.dataset.rechazar,'rechazado'));
    });
  },
  _visar(id,estado){
    const comentario=document.getElementById('comentario-'+id).value.trim();
    const updates={
      estado,
      visador:'Carlos Mendoza',
      comentarioVisacion:comentario||'Sin comentarios'
    };
    if(estado==='rechazado'){
      updates.fechaCierre=new Date().toISOString();
    }
    Store.updateInCollection('tickets',id,updates);
    document.dispatchEvent(new CustomEvent('data:change'));
  },
  _renderHistorial(){
    const tickets=Store.getCollection('tickets');
    const solicitantes=Store.getCollection('solicitantes');
    const categorias=Store.getCollection('categorias');
    const visados=tickets.filter(t=>t.estado==='aprobado'||t.estado==='rechazado'||t.estado==='en proceso'||t.estado==='resuelto'||t.estado==='cerrado')
      .sort((a,b)=>b.fechaCreacion.localeCompare(a.fechaCreacion));
    if(visados.length===0){
      this.els.historialList.innerHTML='<div class="empty-state"><p>No hay tickets visados aún</p></div>';
      return;
    }
    this.els.historialList.innerHTML=visados.map(t=>{
      const s=solicitantes.find(s=>s.id===t.idSolicitante);
      const c=categorias.find(c=>c.id===t.idCategoria);
      const eb='estado-badge--'+t.estado;
      const hlClass='historial-item '+(t.estado==='aprobado'||t.estado==='en proceso'||t.estado==='resuelto'||t.estado==='cerrado'?'aprobado':'rechazado');
      return '<div class="gestion-item '+hlClass+'">'+
        '<div class="gestion-item-header">'+
          '<div class="gestion-item-info">'+
            '<div class="titulo">'+Utils.escapeHtml(t.titulo)+'</div>'+
            '<div class="detalle">'+(c?'<span style="display:inline-flex;align-items:center;gap:4px"><span style="width:10px;height:10px;border-radius:2px;background:'+c.color+'"></span>'+Utils.escapeHtml(c.nombre)+'</span>':'?')+' · '+(s?Utils.escapeHtml(s.nombre):'?')+'</div>'+
            '<div class="detalle">Visado por: <strong>'+Utils.escapeHtml(t.visador||'?')+'</strong> · <span class="estado-badge '+eb+'">'+t.estado+'</span></div>'+
            (t.comentarioVisacion?'<div class="detalle" style="margin-top:4px;font-style:italic">💬 '+Utils.escapeHtml(t.comentarioVisacion)+'</div>':'')+
          '</div>'+
        '</div>'+
        (t.estado==='aprobado'||t.estado==='en proceso'?
          '<div class="estado-actions">'+
            (t.estado==='aprobado'?'<button class="btn btn--primary btn--sm" data-iniciar="'+t.id+'">▶️ Iniciar Proceso</button>':'')+
            (t.estado==='en proceso'?'<button class="btn btn--success btn--sm" data-resolver="'+t.id+'">✅ Resolver</button>':'')+
          '</div>':'')
      '</div>';
    }).join('');
    this.els.historialList.querySelectorAll('[data-iniciar]').forEach(btn=>{
      btn.addEventListener('click',()=>{
        Store.updateInCollection('tickets',btn.dataset.iniciar,{estado:'en proceso'});
        document.dispatchEvent(new CustomEvent('data:change'));
      });
    });
    this.els.historialList.querySelectorAll('[data-resolver]').forEach(btn=>{
      btn.addEventListener('click',()=>{
        Store.updateInCollection('tickets',btn.dataset.resolver,{estado:'resuelto',fechaCierre:new Date().toISOString()});
        document.dispatchEvent(new CustomEvent('data:change'));
      });
    });
  }
};
