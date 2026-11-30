import { isRoutedLocale } from "./config";

/**
 * Parámetros de ruta de una plantilla. Las páginas en francés y árabe renderizan las
 * mismas plantillas desde `src/pages/{fr,ar}/[...route].astro`, que les pasan los
 * parámetros en la prop `route` (sus direcciones traducidas no siguen el patrón de carpetas).
 */
export function routeParams<T>(astro: { params: Record<string, string | undefined>; props: Record<string, any> }): T {
  return (astro.props.route ?? astro.params) as T;
}

/** De todas las rutas de una plantilla, las que se sirven desde `src/pages/[lang]/…`. */
export function routedPaths<T extends { params: { lang: string } }>(paths: T[]): T[] {
  return paths.filter((p) => isRoutedLocale(p.params.lang));
}
