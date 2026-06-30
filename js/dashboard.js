const Dashboard={
  els:{},
  init(){
    this.els.totalCard=document.getElementById('dash-total');
    this.els.pendientesCard=document.getElementById('dash-pendientes');
    this.els.procesoCard=document.getElementById('dash-proceso');
    this.els.resueltosCard=document.getElementById('dash-resueltos');
  },
  render(){
    const tickets=Store.getCollection('tickets');
    const categorias=Store.getCollection('categorias');
    const currentMonth=Utils.getCurrentMonth();
    const total=tickets.length;
    const pendientes=tickets.filter(t=>t.estado==='pendiente').length;
    const enProceso=tickets.filter(t=>t.estado==='en proceso'||t.estado==='aprobado').length;
    const resueltosMes=tickets.filter(t=>{
      if(t.estado!=='resuelto'&&t.estado!=='cerrado')return false;
      if(t.fechaCierre&&t.fechaCierre.startsWith(currentMonth))return true;
      return false;
    }).length;
    this.els.totalCard.innerHTML='<div class="card-label">Total Tickets</div><div class="card-value">'+total+'</div>';
    this.els.pendientesCard.innerHTML='<div class="card-label">Pendientes Visación</div><div class="card-value">'+pendientes+'</div>';
    this.els.procesoCard.innerHTML='<div class="card-label">En Proceso</div><div class="card-value">'+enProceso+'</div>';
    this.els.resueltosCard.innerHTML='<div class="card-label">Resueltos este Mes</div><div class="card-value">'+resueltosMes+'</div>';
    this._renderCharts(tickets,categorias);
  },
  _renderCharts(tickets,categorias){
    const porCategoria=categorias.map(c=>{
      const total=tickets.filter(t=>t.idCategoria===c.id).length;
      return{label:c.nombre,valor:total,color:c.color};
    }).filter(d=>d.valor>0);
    Charts.renderDona('chart-dona-cat',porCategoria);
    const estados=['pendiente','aprobado','en proceso','resuelto','cerrado','rechazado'];
    const estadoColores={pendiente:'#d97706',aprobado:'#16a34a','en proceso':'#3b82f6',resuelto:'#0ea5e9',cerrado:'#64748b',rechazado:'#dc2626'};
    const porEstado=estados.map(e=>{
      const total=tickets.filter(t=>t.estado===e).length;
      return{label:e,valor:total,color:estadoColores[e]};
    }).filter(d=>d.valor>0);
    Charts.renderDona('chart-dona-est',porEstado);
    const meses=[];
    for(let i=5;i>=0;i--){
      const d=new Date();d.setMonth(d.getMonth()-i);
      const m=d.toISOString().slice(0,7);
      const total=tickets.filter(t=>t.fechaCreacion&&t.fechaCreacion.startsWith(m)).length;
      meses.push({label:Utils.getMonthName(m),valor:total});
    }
    Charts.renderBarras('chart-barras',meses);
  }
};
