/* 
Style Active Links
There is a special version of the Link component called
NavLink that knows whether the link's URL is "active" or not.

The NavLink is especially useful for:

   - Navigation menus
   - Breadcrumbs
   - Tabs

A NavLink is considered active if the current URL matches its `t` prop.

The NavLink component makes it easier to style active links.
*/

/* 
Create a new element called navLinkStyles and replace <Link> with <NavLink> in App.

Note that we also need to import the NavLink component from 'react-router-dom'.
*/
import { NavLink } from 'react-router-dom';
import navLinkStyles from './navLinkStyles.js';

function Navigation() {
  return (
    <nav style={{ marginBottom: '20px' }}>
      <NavLink to="/" style={navLinkStyles} end>
        Home2
      </NavLink>

      {' | '}

      <NavLink to="/about" style={navLinkStyles}>
        About2
      </NavLink>

      {' | '}

      <NavLink to="/contact" style={navLinkStyles}>
        Contact2
      </NavLink>
    </nav>
  );
}

export default Navigation;