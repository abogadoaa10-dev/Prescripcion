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
export const NavigationItemsAdmin: NavigationItem[] = [
  {
    id: 'navigation',
    title: 'Portal de administrador',
    type: 'group',
    icon: 'icon-group',
    children: [

      {
        id: 'carga-masiva',
        title: 'Carga Masiva',
        type: 'item',
        url: '/carga-masiva',
        icon: 'feather icon-file-text'
      }
    ]
  },

];
