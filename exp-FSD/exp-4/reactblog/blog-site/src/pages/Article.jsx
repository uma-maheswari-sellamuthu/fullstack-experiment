// src/pages/Article.jsx
import React from 'react';
import { useParams, Link } from 'react-router-dom';
import styled from 'styled-components';
import { newsData } from '../data';
const ArticleContainer = styled.div`
  max-width: 800px;
  margin: 0 auto;
  padding: 3rem 2rem;
  background-color: #242424;
  border-radius: 8px;
  margin-top: 2rem;
`;

const BackButton = styled(Link)`
  color: #646cff;
  text-decoration: none;
  font-weight: bold;
  margin-bottom: 2rem;
  display: inline-block;
  
  &:hover {
    text-decoration: underline;
  }
`;

const Title = styled.h1`
  font-size: 2.5rem;
  color: #ffffff;
  margin-bottom: 1rem;
`;

const Content = styled.p`
  color: #d1d5db;
  font-size: 1.1rem;
  line-height: 1.8;
  margin-top: 2rem;
`;
// Pudhusa Author details-kaga styling
const MetaData = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-top: 1.5rem;
  padding-bottom: 1.5rem;
  border-bottom: 1px solid #333;
`;

const Avatar = styled.div`
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: linear-gradient(135deg, #646cff 0%, #a464ff 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: bold;
  color: white;
`;

const AuthorInfo = styled.div`
  display: flex;
  flex-direction: column;
`;

const AuthorName = styled.span`
  color: #ffffff;
  font-weight: bold;
  font-size: 0.95rem;
`;

const DateAndRead = styled.span`
  color: #888;
  font-size: 0.85rem;
  margin-top: 0.2rem;
`;

const Article = () => {
  const { id } = useParams(); 
  const post = newsData.find((item) => item.id === id);

  if (!post) {
    return <h2 style={{ textAlign: 'center', color: 'white' }}>Post not found!</h2>;
  }

  return (
    <ArticleContainer>
      <BackButton to="/">← Back to Home</BackButton>
      
      <span style={{ color: '#646cff', fontWeight: 'bold', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '1px' }}>
        {post.type}
      </span>
      <Title>{post.title}</Title>
      
      {/* Premium Author & Date Section */}
      <MetaData>
        {/* Avatar-la Author name-oda first letter varum */}
        <Avatar>{post.author.charAt(0)}</Avatar> 
        <AuthorInfo>
          <AuthorName>{post.author}</AuthorName>
          <DateAndRead>{post.date} · {post.readTime}</DateAndRead>
        </AuthorInfo>
      </MetaData>
      
      <Content>{post.content}</Content>
    </ArticleContainer>
  );
};

export default Article;