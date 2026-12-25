// Plain JavaScript on purpose: the declarations of @ant-design/graphs 2.1.1 reach @antv packages whose
// own types do not compile with skipLibCheck off. graph-library.d.ts describes the result instead.
/** The drawing library, loaded only when a diagram is on the page. */
export const loadGraphLibrary = () => import('@ant-design/graphs');
