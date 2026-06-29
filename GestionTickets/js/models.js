const Models={
  defaultCategorias:[
    {id:'cat-1',nombre:'Asesoría',color:'#6366f1'},
    {id:'cat-2',nombre:'Soporte Técnico',color:'#e74c3c'},
    {id:'cat-3',nombre:'Capacitación',color:'#10b981'},
    {id:'cat-4',nombre:'Infraestructura',color:'#f59e0b'},
    {id:'cat-5',nombre:'Desarrollo',color:'#8b5cf6'},
    {id:'cat-6',nombre:'Logística',color:'#14b8a6'},
    {id:'cat-7',nombre:'RRHH',color:'#ec4899'},
    {id:'cat-8',nombre:'Otros',color:'#94a3b8'},
  ],
  PRESET_SOLICITANTES:[
    {id:'sol-1',nombre:'Sofía Hernández',departamento:'Ventas'},
    {id:'sol-2',nombre:'Benjamín Muñoz',departamento:'TI'},
    {id:'sol-3',nombre:'Valentina Soto',departamento:'RRHH'},
    {id:'sol-4',nombre:'Mateo González',departamento:'Ventas'},
    {id:'sol-5',nombre:'Isabella Rojas',departamento:'TI'},
    {id:'sol-6',nombre:'Sebastián López',departamento:'Operaciones'},
  ],
  PRESET_TICKETS:[
    {idSolicitante:'sol-1',idCategoria:'cat-1',titulo:'Asesoría para implementación CRM',descripcion:'Solicito asesoría para evaluar e implementar un sistema CRM en el departamento de Ventas',prioridad:'alta',areaDestino:'TI',estado:'aprobado',visador:'Carlos Mendoza',comentarioVisacion:'Proceder con la implementación, coordinar con TI',fechaCreacion:'2026-06-10T14:30:00',fechaCierre:null},
    {idSolicitante:'sol-2',idCategoria:'cat-2',titulo:'Fallo servidor principal',descripcion:'El servidor principal presenta caídas intermitentes que afectan a todo el equipo',prioridad:'crítica',areaDestino:'TI',estado:'resuelto',visador:'Carlos Mendoza',comentarioVisacion:'Urgente, asignar equipo de soporte',fechaCreacion:'2026-06-12T09:15:00',fechaCierre:'2026-06-14T18:00:00'},
    {idSolicitante:'sol-3',idCategoria:'cat-3',titulo:'Curso de liderazgo para supervisores',descripcion:'Necesitamos contratar un curso de liderazgo para los 8 supervisores del área',prioridad:'media',areaDestino:'RRHH',estado:'pendiente',visador:null,comentarioVisacion:null,fechaCreacion:'2026-06-18T11:00:00',fechaCierre:null},
    {idSolicitante:'sol-4',idCategoria:'cat-4',titulo:'Actualización switch red oficina',descripcion:'Se requiere actualizar el switch principal de la red para mejorar velocidad y cobertura',prioridad:'alta',areaDestino:'TI',estado:'pendiente',visador:null,comentarioVisacion:null,fechaCreacion:'2026-06-20T08:45:00',fechaCierre:null},
    {idSolicitante:'sol-5',idCategoria:'cat-5',titulo:'Desarrollo módulo facturación',descripcion:'Desarrollar módulo de facturación electrónica para integración con SII',prioridad:'media',areaDestino:'TI',estado:'en proceso',visador:'Carlos Mendoza',comentarioVisacion:'Aprobado, incluir en sprint actual',fechaCreacion:'2026-06-05T16:20:00',fechaCierre:null},
    {idSolicitante:'sol-6',idCategoria:'cat-6',titulo:'Traslado mobiliario piso 3',descripcion:'Solicito traslado de 5 escritorios y 10 sillas desde bodega al piso 3',prioridad:'baja',areaDestino:'Operaciones',estado:'rechazado',visador:'Carlos Mendoza',comentarioVisacion:'Solicitar cotización de fletes primero',fechaCreacion:'2026-06-15T10:30:00',fechaCierre:'2026-06-16T09:00:00'},
    {idSolicitante:'sol-1',idCategoria:'cat-7',titulo:'Evaluación desempeño Q2',descripcion:'Solicito programar las evaluaciones de desempeño del segundo trimestre para mi equipo',prioridad:'media',areaDestino:'RRHH',estado:'pendiente',visador:null,comentarioVisacion:null,fechaCreacion:'2026-06-22T15:00:00',fechaCierre:null},
    {idSolicitante:'sol-2',idCategoria:'cat-1',titulo:'Consulta sobre políticas de seguridad',descripcion:'Necesito orientación sobre las nuevas políticas de seguridad informática para el equipo',prioridad:'baja',areaDestino:'TI',estado:'cerrado',visador:'Carlos Mendoza',comentarioVisacion:'Derivado a documentación interna',fechaCreacion:'2026-05-28T13:45:00',fechaCierre:'2026-06-02T11:30:00'},
    {idSolicitante:'sol-4',idCategoria:'cat-2',titulo:'Configuración VPN nuevo personal',descripcion:'Se incorporaron 3 personas nuevas que necesitan acceso VPN configurado',prioridad:'alta',areaDestino:'TI',estado:'resuelto',visador:'Carlos Mendoza',comentarioVisacion:'Asignar técnico para configuración',fechaCreacion:'2026-06-08T09:00:00',fechaCierre:'2026-06-11T17:00:00'},
    {idSolicitante:'sol-6',idCategoria:'cat-6',titulo:'Reposición insumos oficina',descripcion:'Solicito reposición de insumos de oficina (tóner, papel, carpetas) para el piso 2',prioridad:'media',areaDestino:'Operaciones',estado:'rechazado',visador:'Carlos Mendoza',comentarioVisacion:'Sin presupuesto disponible este mes',fechaCreacion:'2026-06-19T12:15:00',fechaCierre:'2026-06-19T14:00:00'},
  ],
  initDefaults(){
    if(!Store.get('solicitantes'))Store.set('solicitantes',this.PRESET_SOLICITANTES);
    if(!Store.get('categorias'))Store.set('categorias',this.defaultCategorias);
    if(!Store.get('tickets')){
      const tickets=this.PRESET_TICKETS.map((t,i)=>{
        let fechaCierre=null;
        if(t.estado==='resuelto'||t.estado==='cerrado'||t.estado==='rechazado'){
          fechaCierre=t.fechaCierre||new Date().toISOString();
        }
        return{
          id:'ticket-'+(i+1),
          ...t,
          fechaCierre
        };
      });
      Store.set('tickets',tickets);
    }
  },
  crearTicket(data){
    return{
      id:Utils.uuid(),
      idSolicitante:data.idSolicitante,
      idCategoria:data.idCategoria,
      titulo:data.titulo.trim(),
      descripcion:data.descripcion.trim(),
      prioridad:data.prioridad,
      areaDestino:data.areaDestino,
      estado:'pendiente',
      visador:null,
      comentarioVisacion:null,
      fechaCreacion:new Date().toISOString(),
      fechaCierre:null
    };
  }
};
