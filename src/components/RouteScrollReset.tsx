// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export function RouteScrollReset() {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return null;
}
