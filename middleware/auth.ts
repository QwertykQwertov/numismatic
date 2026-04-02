export default defineNuxtRouteMiddleware((to, from) => {
  const token = localStorage.getItem('admin_token');
  
  if (!token && to.path.startsWith('/admin') && to.path !== '/admin/login') {
    return '/admin/login';
  }
  
  if (token && to.path === '/admin/login') {
    return '/admin/products';
  }
});
