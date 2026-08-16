import {Link} from 'react-router-dom';
function Logo() {
  return (
    <div>
      <Link to="/" style={{ textDecoration: 'none' , color: 'inherit' }}>
        <strong>Kashop</strong>
      </Link>
    </div>
  )
}
export default Logo;