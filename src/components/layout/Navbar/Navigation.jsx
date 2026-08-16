import {Link} from 'react-router-dom';
import {Box} from '@mui/material';
//Data Driven Rendering : بدل تعديل jsx لكل رابط على حدى، يمكننا عمل مصفوفة تحتوي على جميع الروابط ونقوم بعمل map لها لتوليد عناصر JSX تلقائياً. هذا يسهل عملية التعديل والإضافة لاحقاً.

const NavigationLinks = [
  {label: 'Home', path: '/'},
  {label: 'Products', path: '/products'},
  {label: 'Offers', path: '/offers'},
  {label: 'About', path: '/about'},
  {label: 'Contact', path: '/contact'},
];

function Navigation() {
  return (
    <Box component="nav" sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
      {NavigationLinks.map((link) => (
        <Link key={link.path} to={link.path} style={{ textDecoration: 'none', color: 'inherit' }}>
          {link.label}
        </Link>
      ))}
    </Box>
  );
}
export default Navigation;