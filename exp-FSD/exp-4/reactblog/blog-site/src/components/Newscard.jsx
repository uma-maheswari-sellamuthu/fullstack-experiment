import styled from 'styled-components';
import { Link } from 'react-router-dom';

// --- Styled Components ---

const Card = styled.div`
  background-color: #242424;
  border: 1px solid #333;
  border-radius: 8px;
  padding: 1.5rem;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.3);
  margin-bottom: 1.5rem;
  transition: transform 0.2s ease, border-color 0.2s ease;

  &:hover {
    transform: translateY(-5px);
    border-color: #646cff;
  }
`;

const Badge = styled.span`
  background-color: rgba(100, 108, 255, 0.2);
  color: #646cff;
  font-size: 0.75rem;
  font-weight: bold;
  padding: 0.3rem 0.6rem;
  border-radius: 4px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
`;

const Title = styled.h2`
  margin: 1rem 0 0.5rem 0;
  font-size: 1.4rem;
  color: #ffffff;
`;

const Snippet = styled.p`
  color: #a0a0a0;
  font-size: 0.95rem;
  line-height: 1.6;
  margin-bottom: 1.2rem;
`;

const ExternalLink = styled.a`
  color: #646cff;
  font-weight: 600;
  text-decoration: none;
  font-size: 0.9rem;
  display: inline-block;

  &:hover {
    text-decoration: underline;
    color: #535bf2;
  }
`;
const StyledReadMore = styled(Link)`
  color: #646cff;
  font-weight: 600;
  text-decoration: none;
  font-size: 0.9rem;
  display: inline-block;

  &:hover {
    text-decoration: underline;
    color: #535bf2;
  }
`;
// --- Main React Component ---

const NewsCard = ({ id, title, type, snippet }) => { 
  return (
    <Card>
      <Badge>{type}</Badge>
      <Title>{title}</Title>
      <Snippet>{snippet}</Snippet>
      
      {/* <a> tag-ku bathila <Link> use panrom. URL-la id-a anupurom */}
      <StyledReadMore to={`/post/${id}`}>
        Read Full Story →
      </StyledReadMore>
    </Card>
  );
};

export default NewsCard;