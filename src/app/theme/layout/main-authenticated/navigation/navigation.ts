export interface NavigationItem {
  id: string;
  title: string;
  type: 'item' | 'collapse' | 'group';
  translate?: string;
  icon?: string;
  hidden?: boolean;
  url?: string;
  classes?: string;
  exactMatch?: boolean;
  external?: boolean;
  target?: boolean;
  hide?: boolean;
  breadcrumbs?: boolean;
  badge?: {
    title?: string;
    type?: string;
  };
  children?: NavigationItem[];
}
export const NavigationItems: NavigationItem[] = [
  {
    id: 'navigation',
    title: 'Portal del Cliente',
    type: 'group',
    icon: 'icon-group',
    children: [
      {
        id: 'procesos',
        title: 'Mis procesos',
        type: 'item',
        url: '/mis-procesos',
        icon: 'feather icon-briefcase'
      },
      {
        id: 'documentos',
        title: 'Mis documentos',
        type: 'item',
        url: '/documentos',
        icon: 'feather icon-file-text'
      }/*,
      {
        id: 'carga-masiva',
        title: 'Carga Masiva',
        type: 'item',
        url: '/carga-masiva',
        icon: 'feather icon-file-text'
      }*/
    ]
  },

];
