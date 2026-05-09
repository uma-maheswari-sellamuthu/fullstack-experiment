import { Link } from 'react-router-dom';
import styled from 'styled-components';

const NavContainer = styled.nav`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1.2rem 2rem;
  background-color: #1e1e1e;
  border-bottom: 1px solid #333;
`;

const Logo = styled(Link)`
  font-size: 1.5rem;
  font-weight: 900;
  color: #646cff;
  text-decoration: none;
  letter-spacing: 1px;

  &:hover {
    color: #535bf2;
  }
`;

const NavMenu = styled.div`
  display: flex;
  gap: 2rem;
`;

const StyledLink = styled(Link)`
  color: #d1d5db;
  text-decoration: none;
  font-size: 1rem;
  font-weight: 500;
  transition: color 0.2s ease-in-out;

  &:hover {
    color: #646cff;
  }
`;

const Navbar = () => {
  return (
    <NavContainer>
      <Logo to="/">The Daily news</Logo>
      <NavMenu>
        <StyledLink to="/">Latest Feed</StyledLink>
        <StyledLink to="/about">About</StyledLink>
        {/* Submit Link removed successfully! */}
      </NavMenu>
    </NavContainer>
  );
};

export default Navbar;