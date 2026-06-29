const Tickets={
  els:{},editId:null,
  init(){
    this.els.modal=document.getElementById('ticket-modal');
    this.els.form=document.getElementById('ticket-form');
    this.els.openBtn=document.getElementById('ticket-nuevo-btn');
    this.els.closeBtn=this.els.modal.querySelector('.modal-close');
    this.els.cancelBtn=this.els.modal.querySelector('.btn--ghost');
    this.els.tableBody=document.getElementById('tickets-tbody');
    this.els.filtroSolicitante=document.getElementById('filtro-solicitante');
    this.els.filtroCategoria=document.getElementById('filtro-categoria');
    this.els.filtroPrioridad=document.getElementById('filtro-prioridad');
    this.els.filtroEstado=document.getElementById('filtro-estado');
    this.els.filtroArea=document.getElementById('filtro-area');
    this.els.modalTitle=this.els.modal.querySelector('.modal-header h2');
    this._bindEvents();
  },
  _bindEvents(){
    this.els.openBtn.addEventListener('click',()=>this.open());
    this.els.closeBtn.addEventListener('click',()=>this.close());
    this.els.cancelBtn.addEventListener('click',()=>this.close());
    this.els.modal.addEventListener('click',e=>{if(e.target===this.els.modal)this.close()});
    this.els.form.addEventListener('submit',e=>{e.preventDefault();this._save()});
    [this.els.filtroSolicitante,this.els.filtroCategoria,this.els.filtroPrioridad,this.els.filtroEstado,this.els.filtroArea].forEach(el=>{
      el.addEventListener('change',()=>this.render());
    });
  },
  open(ticket){
    this.editId=ticket?ticket.id:null;
    this.els.modalTitle.textContent=ticket?'Editar Ticket':'Nuevo Ticket';
    this._populateSelects();
    if(ticket){
      document.getElementById('ticket-solicitante').value=ticket.idSolicitante;
      document.getElementById('ticket-categoria').value=ticket.idCategoria;
      document.getElementById('ticket-titulo').value=ticket.titulo;
      document.getElementById('ticket-descripcion').value=ticket.descripcion;
      document.getElementById('ticket-prioridad').value=ticket.prioridad;
      document.getElementById('ticket-area').value=ticket.areaDestino;
    }else{
      this.els.form.reset();
      document.getElementById('ticket-prioridad').value='media';
      document.getElementById('ticket-area').value='TI';
    }
    this.els.modal.classList.add('active');
  },
  close(){
    this.els.modal.classList.remove('active');
    this.editId=null;
    this.els.form.reset();
  },
  _populateSelects(){
    const sSelect=document.getElementById('ticket-solicitante');
    const cSelect=document.getElementById('ticket-categoria');
    const solicitantes=Store.getCollection('solicitantes');
    const categorias=Store.getCollection('categorias');
    sSelect.innerHTML='<option value="">Seleccionar...</option>'+solicitantes.map(s=>
      '<option value="'+s.id+'">'+Utils.escapeHtml(s.nombre)+'</option>'
    ).join('');
    cSelect.innerHTML='<option value="">Seleccionar...</option>'+categorias.map(c=>
      '<option value="'+c.id+'">'+Utils.escapeHtml(c.nombre)+'</option>'
    ).join('');
  },
  _save(){
    const data={
      idSolicitante:document.getElementById('ticket-solicitante').value,
      idCategoria:document.getElementById('ticket-categoria').value,
      titulo:document.getElementById('ticket-titulo').value,
      descripcion:document.getElementById('ticket-descripcion').value,
      prioridad:document.getElementById('ticket-prioridad').value,
      areaDestino:document.getElementById('ticket-area').value,
    };
    if(!data.idSolicitante||!data.idCategoria||!data.titulo||!data.areaDestino){
      alert('Completa todos los campos obligatorios.');return;
    }
    if(this.editId){
      Store.updateInCollection('tickets',this.editId,data);
    }else{
      Store.addToCollection('tickets',Models.crearTicket(data));
    }
    this.close();
    document.dispatchEvent(new CustomEvent('data:change'));
  },
  render(){
    const tickets=Store.getCollection('tickets');
    const solicitantes=Store.getCollection('solicitantes');
    const categorias=Store.getCollection('categorias');
    const fs=this.els.filtroSolicitante.value;
    const fc=this.els.filtroCategoria.value;
    const fp=this.els.filtroPrioridad.value;
    const fe=this.els.filtroEstado.value;
    const fa=this.els.filtroArea.value;
    this._populateFilterSelects(solicitantes,categorias);
    let filtrados=tickets.filter(t=>{
      if(fs&&t.idSolicitante!==fs)return false;
      if(fc&&t.idCategoria!==fc)return false;
      if(fp&&t.prioridad!==fp)return false;
      if(fe&&t.estado!==fe)return false;
      if(fa&&t.areaDestino!==fa)return false;
      return true;
    }).sort((a,b)=>b.fechaCreacion.localeCompare(a.fechaCreacion));
    if(filtrados.length===0){
      this.els.tableBody.innerHTML='<tr><td colspan="7"><div class="empty-state"><p>No se encontraron tickets</p></div></td></tr>';
      return;
    }
    this.els.tableBody.innerHTML=filtrados.map(t=>{
      const s=solicitantes.find(s=>s.id===t.idSolicitante);
      const c=categorias.find(c=>c.id===t.idCategoria);
      const eb='estado-badge--'+t.estado;
      const pb='prioridad-badge--'+t.prioridad;
      return '<tr>'+
        '<td>'+Utils.escapeHtml(t.titulo)+'</td>'+
        '<td>'+(s?Utils.escapeHtml(s.nombre):'?')+'</td>'+
        '<td>'+(c?'<span style="display:inline-flex;align-items:center;gap:4px"><span style="width:10px;height:10px;border-radius:2px;background:'+c.color+'"></span>'+Utils.escapeHtml(c.nombre)+'</span>':'?')+'</td>'+
        '<td><span class="prioridad-badge '+pb+'">'+t.prioridad+'</span></td>'+
        '<td>'+Utils.escapeHtml(t.areaDestino)+'</td>'+
        '<td><span class="estado-badge '+eb+'">'+t.estado+'</span></td>'+
        '<td><button class="btn btn--ghost btn--sm" data-edit="'+t.id+'">✏️</button><button class="btn btn--ghost btn--sm" data-delete="'+t.id+'">🗑️</button></td>'+
        '</tr>';
    }).join('');
    this.els.tableBody.querySelectorAll('[data-edit]').forEach(btn=>{
      btn.addEventListener('click',()=>{
        const t=Store.getById('tickets',btn.dataset.edit);
        if(t)this.open(t);
      });
    });
    this.els.tableBody.querySelectorAll('[data-delete]').forEach(btn=>{
      btn.addEventListener('click',()=>{
        if(confirm('¿Eliminar este ticket?')){
          Store.removeFromCollection('tickets',btn.dataset.delete);
          document.dispatchEvent(new CustomEvent('data:change'));
        }
      });
    });
  },
  _populateFilterSelects(solicitantes,categorias){
    const currentS=this.els.filtroSolicitante.value;
    const currentC=this.els.filtroCategoria.value;
    this.els.filtroSolicitante.innerHTML='<option value="">Todos los solicitantes</option>'+
      solicitantes.map(s=>'<option value="'+s.id+'"'+(s.id===currentS?' selected':'')+'>'+Utils.escapeHtml(s.nombre)+'</option>').join('');
    this.els.filtroCategoria.innerHTML='<option value="">Todas las categorías</option>'+
      categorias.map(c=>'<option value="'+c.id+'"'+(c.id===currentC?' selected':'')+'>'+Utils.escapeHtml(c.nombre)+'</option>').join('');
  }
};
