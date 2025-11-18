// src/router.tsx
import { createBrowserRouter, useRouteError } from 'react-router-dom';
import { lazy } from 'react';
import App from '../App';

const Home = lazy(() => import('./Dashboard'));   // your current Body = Home
// const Header = lazy(() => import('./Header')); // create this if you don’t have it yet
// const About = lazy(() => import('./About'));
// const Contact = lazy(() => import('./Contact'));
// const RestaurantMenu = lazy(() => import('./RestaurantMenu'));
// const NotFound = lazy(() => import('./components/NotFound')); // optional

// function LoaderFallback() {
//   return <div style={{ padding: 24 }}>Loading…</div>;
// }

function RouteErrorBoundary() {
  const err = useRouteError();
  console.log(err);
  // Simple error UI (can read useRouteError() if you want details)
  return <div style={{ padding: 24 }}><h1>Oops!!!</h1><h2>Something went wrong.</h2></div>;
}

const router = createBrowserRouter([
  {
    path: '/',
    element: (
      <App />

    ),
    children: [
      {
        path: '/',
        element: <Home />,
      },
    //   {
    //     path: '/about',
    //     element: <About />,
    //     children : [
    //       {
    //         path: 'contact',
    //         element: <Contact />
    //       }
    //     ]
    //   },
    //   {
    //     path: '/contact',
    //     element: <Contact />,
    //   },
    //   {
    //     path: '/restaurant/:resId',
    //     element: <RestaurantMenu />,
    //   },
    ],
    errorElement: <RouteErrorBoundary />
  },
//   {
//     path: '/header',
//     element: <Header />,
//   },
]);

export default router;