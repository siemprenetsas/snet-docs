import { createElement, type ReactNode } from 'react';
import {
  Archive,
  BookOpen,
  BookOpenCheck,
  Briefcase,
  Building2,
  Calculator,
  CalendarDays,
  ChartPie,
  CheckSquare,
  CircleDot,
  CircleHelp,
  ClipboardList,
  FileArchive,
  FilePenLine,
  FileText,
  FolderKanban,
  FolderOpen,
  FolderPlus,
  Globe,
  GraduationCap,
  GripVertical,
  HardDrive,
  HeartHandshake,
  History,
  Image as ImageIcon,
  Images,
  Info,
  KeyRound,
  LayoutDashboard,
  LayoutTemplate,
  Link2,
  ListChecks,
  ListTodo,
  Lock,
  LogIn,
  Mail,
  MapPin,
  MessagesSquare,
  Mic,
  Monitor,
  MousePointer2,
  Presentation,
  Send,
  Settings,
  Shield,
  Sparkles,
  Tag,
  ToggleLeft,
  Type,
  UserCheck,
  UserPlus,
  Users,
  UsersRound,
  Video,
  Vote,
  WandSparkles,
  type LucideIcon,
} from 'lucide-react';

export const menuIcons: Record<string, LucideIcon> = {
  Archive,
  BookOpen,
  BookOpenCheck,
  Briefcase,
  Building2,
  Calculator,
  CalendarDays,
  ChartPie,
  CheckSquare,
  CircleDot,
  CircleHelp,
  ClipboardList,
  FileArchive,
  FilePenLine,
  FileText,
  FolderKanban,
  FolderOpen,
  FolderPlus,
  Globe,
  GraduationCap,
  GripVertical,
  HardDrive,
  HeartHandshake,
  History,
  ImageIcon,
  Images,
  Info,
  KeyRound,
  LayoutDashboard,
  LayoutTemplate,
  Link2,
  ListChecks,
  ListTodo,
  Lock,
  LogIn,
  Mail,
  MapPin,
  MessagesSquare,
  Mic,
  Monitor,
  MousePointer2,
  Presentation,
  Send,
  Settings,
  Shield,
  Sparkles,
  Tag,
  ToggleLeft,
  Type,
  UserCheck,
  UserPlus,
  Users,
  UsersRound,
  Video,
  Vote,
  WandSparkles,
};

const PRETTY_PREFIXES: Array<[string, string]> = [
  ['/google-workspace-for-education', '/docs/google-workspace'],
  ['/paginas-web', '/docs/paginas-web'],
  ['/sistema-electoral', '/docs/sistema-electoral'],
  ['/chamilo', '/docs/chamilo'],
  ['/morce', '/docs/morce'],
  ['/recalh', '/docs/recalh'],
];

/** Rutas de documentación → nombre Lucide (secciones y guías). */
const DOCS_ICONS: Record<string, string> = {
  '/docs/chamilo/pasos-iniciales': 'LogIn',
  '/docs/chamilo/pasos-iniciales/que-es-chamilo': 'Info',
  '/docs/chamilo/pasos-iniciales/como-ingresar-a-chamilo': 'LogIn',
  '/docs/chamilo/pasos-iniciales/generalidades': 'LayoutDashboard',
  '/docs/chamilo/pasos-iniciales/creacion-de-cursos': 'FolderPlus',
  '/docs/chamilo/pasos-iniciales/administracion-del-curso': 'Settings',
  '/docs/chamilo/pasos-iniciales/editor-de-contenido': 'FilePenLine',
  '/docs/chamilo/pagina-principal': 'LayoutDashboard',
  '/docs/chamilo/pagina-principal/texto-de-introduccion': 'Type',
  '/docs/chamilo/pagina-principal/ocultar-y-personalizar-iconos': 'Sparkles',
  '/docs/chamilo/pagina-principal/herramientas-de-creacion-de-contenidos': 'FolderOpen',
  '/docs/chamilo/pagina-principal/herramientas-de-administracion': 'Settings',
  '/docs/chamilo/pagina-principal/herramientas-de-interaccion': 'MessagesSquare',
  '/docs/chamilo/descripcion-del-curso': 'Info',
  '/docs/chamilo/descripcion-del-curso/descripcion': 'FileText',
  '/docs/chamilo/documentos': 'FolderOpen',
  '/docs/chamilo/documentos/documentos': 'FolderOpen',
  '/docs/chamilo/documentos/crear-documento': 'FilePenLine',
  '/docs/chamilo/documentos/dibujar': 'WandSparkles',
  '/docs/chamilo/documentos/grabar-mi-voz': 'Mic',
  '/docs/chamilo/documentos/enviar-documento': 'Send',
  '/docs/chamilo/documentos/crear-una-carpeta': 'FolderPlus',
  '/docs/chamilo/documentos/ver-presentacion': 'Presentation',
  '/docs/chamilo/documentos/cuota-de-espacio-del-curso': 'HardDrive',
  '/docs/chamilo/documentos/guardando-documentos-zip': 'FileArchive',
  '/docs/chamilo/lecciones': 'BookOpen',
  '/docs/chamilo/lecciones/lecciones': 'BookOpen',
  '/docs/chamilo/lecciones/como-crear-una-leccion': 'BookOpenCheck',
  '/docs/chamilo/lecciones/configuracion-de-las-lecciones': 'Settings',
  '/docs/chamilo/lecciones/agregar-contenido-a-la-leccion': 'FileText',
  '/docs/chamilo/lecciones/prerrequisitos': 'ListChecks',
  '/docs/chamilo/enlaces': 'Link2',
  '/docs/chamilo/enlaces/enlaces': 'Link2',
  '/docs/chamilo/enlaces/categorias-de-enlaces': 'Tag',
  '/docs/chamilo/ejercicios': 'ListChecks',
  '/docs/chamilo/ejercicios/ejercicios': 'ListChecks',
  '/docs/chamilo/ejercicios/crear-ejercicio': 'ClipboardList',
  '/docs/chamilo/ejercicios/parametros-avanzados': 'Settings',
  '/docs/chamilo/ejercicios/calificar-ejercicios': 'CheckSquare',
  '/docs/chamilo/ejercicios/banco-de-preguntas': 'Archive',
  '/docs/chamilo/ejercicios/tipos-de-ejercicios': 'ListTodo',
  '/docs/chamilo/ejercicios/tipos-de-ejercicios/anadir-preguntas': 'CircleDot',
  '/docs/chamilo/ejercicios/tipos-de-ejercicios/respuesta-unica': 'CircleDot',
  '/docs/chamilo/ejercicios/tipos-de-ejercicios/respuesta-multiple': 'CheckSquare',
  '/docs/chamilo/ejercicios/tipos-de-ejercicios/rellenar-blancos': 'Type',
  '/docs/chamilo/ejercicios/tipos-de-ejercicios/expresion-oral': 'Mic',
  '/docs/chamilo/ejercicios/tipos-de-ejercicios/hotspot': 'MousePointer2',
  '/docs/chamilo/ejercicios/tipos-de-ejercicios/combinacion-exacta': 'ListChecks',
  '/docs/chamilo/ejercicios/tipos-de-ejercicios/relacionar': 'Link2',
  '/docs/chamilo/ejercicios/tipos-de-ejercicios/respuesta-abierta': 'FilePenLine',
  '/docs/chamilo/ejercicios/tipos-de-ejercicios/respuesta-unica-con-no-se': 'CircleHelp',
  '/docs/chamilo/ejercicios/tipos-de-ejercicios/verdadero-falso-multiple': 'ToggleLeft',
  '/docs/chamilo/ejercicios/tipos-de-ejercicios/combinacion-verdadero-falso': 'ToggleLeft',
  '/docs/chamilo/ejercicios/tipos-de-ejercicios/respuesta-global-multiple': 'ListChecks',
  '/docs/chamilo/ejercicios/tipos-de-ejercicios/pregunta-calculada': 'Calculator',
  '/docs/chamilo/ejercicios/tipos-de-ejercicios/respuesta-de-imagen-unica': 'ImageIcon',
  '/docs/chamilo/ejercicios/tipos-de-ejercicios/arrastrable': 'GripVertical',
  '/docs/chamilo/ejercicios/tipos-de-ejercicios/correspondencia-arrastrable': 'GripVertical',
  '/docs/chamilo/foros': 'MessagesSquare',
  '/docs/chamilo/foros/foro': 'MessagesSquare',
  '/docs/chamilo/usuarios': 'Users',
  '/docs/chamilo/usuarios/usuarios': 'UsersRound',
  '/docs/chamilo/tareas': 'ClipboardList',
  '/docs/chamilo/tareas/tareas': 'ClipboardList',
  '/docs/chamilo/tareas/como-crear-una-tarea': 'ListTodo',
  '/docs/chamilo/tareas/calificar-tareas': 'CheckSquare',
  '/docs/chamilo/capacitacion': 'GraduationCap',
  '/docs/chamilo/capacitacion/capacitacion-docente': 'Video',

  '/docs/paginas-web/wordpress': 'LayoutTemplate',
  '/docs/paginas-web/wordpress/que-es-wordpress': 'Info',
  '/docs/paginas-web/wordpress/acceder-administracion': 'LogIn',
  '/docs/paginas-web/wordpress/recuperar-contrasena': 'KeyRound',
  '/docs/paginas-web/escritorio': 'Monitor',
  '/docs/paginas-web/escritorio/escritorio': 'LayoutDashboard',
  '/docs/paginas-web/escritorio/actualizaciones': 'Sparkles',
  '/docs/paginas-web/entradas': 'FileText',
  '/docs/paginas-web/entradas/todas-las-entradas': 'FileText',
  '/docs/paginas-web/entradas/anadir-nueva': 'FilePenLine',
  '/docs/paginas-web/entradas/categorias': 'FolderOpen',
  '/docs/paginas-web/entradas/etiquetas': 'Tag',
  '/docs/paginas-web/medios': 'Images',
  '/docs/paginas-web/medios/biblioteca': 'Images',
  '/docs/paginas-web/medios/anadir-nuevo': 'FolderPlus',
  '/docs/paginas-web/medios/editar-imagen': 'ImageIcon',
  '/docs/paginas-web/medios/subir-videos': 'Video',
  '/docs/paginas-web/usuarios': 'Users',
  '/docs/paginas-web/usuarios/anadir-usuario': 'UserPlus',
  '/docs/paginas-web/elementor': 'WandSparkles',
  '/docs/paginas-web/elementor/popups': 'Sparkles',

  '/docs/morce/pasos-iniciales': 'Info',
  '/docs/morce/pasos-iniciales/que-es-morce': 'Info',
  '/docs/morce/pasos-iniciales/presentacion': 'Presentation',
  '/docs/morce/interfaz': 'LayoutDashboard',
  '/docs/morce/interfaz/interfaz-de-usuario': 'Monitor',
  '/docs/morce/institucion': 'Building2',
  '/docs/morce/institucion/comunidad-educativa': 'UsersRound',
  '/docs/morce/administracion': 'Settings',
  '/docs/morce/administracion/administracion': 'Settings',
  '/docs/morce/proyectos': 'FolderKanban',
  '/docs/morce/proyectos/proyectos': 'FolderKanban',
  '/docs/morce/orientacion': 'HeartHandshake',
  '/docs/morce/orientacion/orientacion-escolar': 'HeartHandshake',
  '/docs/morce/convivencia': 'Shield',
  '/docs/morce/convivencia/ruta-de-atencion': 'ListChecks',
  '/docs/morce/hoja-de-vida': 'FilePenLine',
  '/docs/morce/hoja-de-vida/anotaciones': 'FilePenLine',
  '/docs/morce/hoja-de-vida/tipos-de-anotaciones': 'ListChecks',
  '/docs/morce/capacitacion': 'GraduationCap',
  '/docs/morce/capacitacion/capacitacion': 'Video',

  '/docs/recalh/introduccion': 'History',
  '/docs/recalh/introduccion/que-es-recalh': 'Info',
  '/docs/recalh/introduccion/inicio-de-sesion': 'LogIn',
  '/docs/recalh/cuentas': 'Users',
  '/docs/recalh/cuentas/gestion-de-usuarios': 'UserPlus',
  '/docs/recalh/ajustes': 'CalendarDays',
  '/docs/recalh/ajustes/calendarios': 'CalendarDays',
  '/docs/recalh/ajustes/modelos-y-grados': 'GraduationCap',
  '/docs/recalh/ajustes/areas-e-intensidades': 'BookOpen',
  '/docs/recalh/calificaciones': 'FileText',
  '/docs/recalh/calificaciones/registrar-estudiantes': 'UsersRound',
  '/docs/recalh/calificaciones/certificado-y-recuperaciones': 'FileArchive',
  '/docs/recalh/administracion': 'FolderOpen',
  '/docs/recalh/administracion/archivos': 'FolderOpen',

  '/docs/google-workspace/introduccion': 'Mail',
  '/docs/google-workspace/introduccion/que-es-google-workspace': 'Info',
  '/docs/google-workspace/consola-admin': 'Shield',
  '/docs/google-workspace/consola-admin/ingresar-consola-admin': 'LogIn',
  '/docs/google-workspace/consola-admin/correos-masivos': 'Mail',
  '/docs/google-workspace/consola-admin/correos-manuales': 'Send',
  '/docs/google-workspace/consola-admin/administracion-de-usuarios': 'Users',
  '/docs/google-workspace/consola-admin/creacion-de-grupos': 'UsersRound',
  '/docs/google-workspace/consola-admin/informes-en-sinai': 'ClipboardList',
  '/docs/google-workspace/todos-los-usuarios': 'HardDrive',
  '/docs/google-workspace/todos-los-usuarios/como-ingresar': 'LogIn',
  '/docs/google-workspace/todos-los-usuarios/recuperar-contrasena': 'Lock',
  '/docs/google-workspace/todos-los-usuarios/google-drive': 'HardDrive',
  '/docs/google-workspace/todos-los-usuarios/calendar-y-meet': 'Video',
  '/docs/google-workspace/dudas-frecuentes': 'CircleHelp',
  '/docs/google-workspace/dudas-frecuentes/preguntas-frecuentes': 'CircleHelp',

  '/docs/sistema-electoral/introduccion': 'Info',
  '/docs/sistema-electoral/introduccion/que-es-sistema-electoral': 'Info',
  '/docs/sistema-electoral/introduccion/inicio-de-sesion': 'LogIn',
  '/docs/sistema-electoral/introduccion/perfil-de-usuario': 'UserCheck',
  '/docs/sistema-electoral/preparacion': 'ClipboardList',
  '/docs/sistema-electoral/preparacion/procesos-electorales': 'CalendarDays',
  '/docs/sistema-electoral/preparacion/cargos': 'Briefcase',
  '/docs/sistema-electoral/preparacion/candidatos': 'UsersRound',
  '/docs/sistema-electoral/preparacion/electores': 'Users',
  '/docs/sistema-electoral/preparacion/pines-y-notificaciones': 'KeyRound',
  '/docs/sistema-electoral/preparacion/asignar-electores-a-cargos': 'ListChecks',
  '/docs/sistema-electoral/preparacion/puestos-y-mesas': 'MapPin',
  '/docs/sistema-electoral/preparacion/asignacion-de-mesas': 'ListTodo',
  '/docs/sistema-electoral/jornada': 'Vote',
  '/docs/sistema-electoral/jornada/estados-de-la-eleccion': 'ToggleLeft',
  '/docs/sistema-electoral/jornada/administrador-de-mesa': 'Monitor',
  '/docs/sistema-electoral/jornada/como-votar': 'Vote',
  '/docs/sistema-electoral/resultados': 'ChartPie',
  '/docs/sistema-electoral/resultados/progreso-de-la-votacion': 'ChartPie',
  '/docs/sistema-electoral/resultados/resultados-y-reportes': 'FileText',
  '/docs/sistema-electoral/usuarios': 'Users',
  '/docs/sistema-electoral/usuarios/usuarios': 'UserPlus',
  '/docs/sistema-electoral/usuarios/roles-y-menus': 'Shield',
  '/docs/sistema-electoral/usuarios/perfil-de-institucion': 'Building2',
};

export function normalizeDocsHref(href: string): string {
  const [path] = href.split(/[?#]/);
  if (!path) return '';
  if (path.startsWith('/docs/')) return path.replace(/\/$/, '') || path;
  for (const [pretty, docs] of PRETTY_PREFIXES) {
    if (path === pretty) return docs;
    if (path.startsWith(`${pretty}/`)) return `${docs}${path.slice(pretty.length)}`;
  }
  return path.replace(/\/$/, '');
}

export function iconNameForHref(href: string): string | undefined {
  const path = normalizeDocsHref(href);
  if (DOCS_ICONS[path]) return DOCS_ICONS[path];

  const parts = path.split('/').filter(Boolean);
  while (parts.length > 1) {
    parts.pop();
    const parent = `/${parts.join('/')}`;
    if (DOCS_ICONS[parent]) return DOCS_ICONS[parent];
  }
  return undefined;
}

export function docsMenuIcon(name: string | undefined): ReactNode {
  if (!name) return;
  const Icon = menuIcons[name] ?? BookOpenCheck;
  return createElement(Icon, {
    className: 'snet-menu-icon',
    'aria-hidden': true,
  });
}

type IconTreeNode = {
  type?: string;
  icon?: unknown;
  url?: string;
  children?: IconTreeNode[];
  [key: string]: unknown;
};

export function hydrateTreeIcons<T>(node: T): T {
  const current = node as IconTreeNode;
  if (!current || typeof current !== 'object') return node;

  const iconName =
    typeof current.icon === 'string'
      ? current.icon
      : current.url
        ? iconNameForHref(String(current.url))
        : undefined;

  const next = {
    ...current,
    icon: docsMenuIcon(iconName) ?? current.icon,
  };

  if (Array.isArray(current.children)) {
    next.children = current.children.map((child) => hydrateTreeIcons(child));
  }

  return next as T;
}
