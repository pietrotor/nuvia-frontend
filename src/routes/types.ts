import { UIMatch } from 'react-router-dom';

import type { AppRoutesEnum } from '@/utils/constants/routes';

export type HandleRoute = {
  breadcrumb: BreadcrumbFunction | string;
  /** Sidebar entry to highlight for a page that is not itself in the sidebar, e.g. a detail page. */
  sidebarId?: AppRoutesEnum;
};
export type BreadcrumbFunction = (args: UIMatch) => string;

export enum MainRouteEnum {
  MAIN = 'Main',
}

export type AllRoutes = MainRouteEnum;
