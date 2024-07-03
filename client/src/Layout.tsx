import { TabNav } from '@radix-ui/themes'
import { NavLink, Outlet, useLocation } from 'react-router-dom'

export default function Layout() {
  const location = useLocation()
  return (
    <>
      <TabNav.Root>
        <TabNav.Link asChild active={location.pathname == '/'}>
          <NavLink to="/">Home</NavLink>
        </TabNav.Link>
        <TabNav.Link asChild active={location.pathname == '/sites'}>
          <NavLink to="/sites">Sites</NavLink>
        </TabNav.Link>
        <TabNav.Link asChild active={location.pathname == '/executions'}>
          <NavLink to="/executions">Executions</NavLink>
        </TabNav.Link>
        <TabNav.Link asChild active={location.pathname == '/graph'}>
          <NavLink to="/graph">Graph</NavLink>
        </TabNav.Link>
      </TabNav.Root>
      <Outlet />
    </>
  )
}
