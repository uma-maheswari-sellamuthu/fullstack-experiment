import styled from 'styled-components';
import NewsCard from '../components/Newscard';
import { newsData } from '../data';
import React, { useState } from 'react'; // Assuming you put data.js in the src/ folder

// --- Styled Components ---

const PageContainer = styled.div`
  max-width: 800px; /* Keeps the blog centered and readable */
  margin: 0 auto;
  padding: 2rem;
`;

const Header = styled.div`
  margin-bottom: 3rem;
  text-align: center;
`;

const Title = styled.h1`
  font-size: 2.5rem;
  color: #ffffff;
  margin-bottom: 0.5rem;
`;

const Subtitle = styled.p`
  color: #a0a0a0;
  font-size: 1.1rem;
`;

const FeedContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem; /* Adds space between each NewsCard */
`;
const FilterContainer = styled.div`
  display: flex;
  justify-content: center;
  gap: 1rem;
  margin-bottom: 2rem;
`;
const FilterButton = styled.button`
  background-color: ${(props) => (props.active ? '#646cff' : '#2a2a2a')};
  color: white;
  border: none;
  padding: 0.5rem 1rem;
  border-radius: 20px;
  cursor: pointer;
  font-weight: bold;
  transition: 0.3s;

  &:hover {
    background-color: #535bf2;
  }
`;  
// --- Main React Component ---
const Home = () => {
  // State to track selected category (Default ah 'ALL' irukkum)
  const [activeCategory, setActiveCategory] = useState('ALL');

  // Logic: ALL na full data varum, illana activeCategory-a vachi filter aagum
  const filteredData = activeCategory === 'ALL' 
    ? newsData 
    : newsData.filter((post) => post.type === activeCategory);

  return (
    <PageContainer>
      <Header>
        <Title>Latest news</Title>
        <Subtitle>The best links, news, and memes from around the web.</Subtitle>
      </Header>

      {/* Filter Buttons */}
      <FilterContainer>
        <FilterButton active={activeCategory === 'ALL'} onClick={() => setActiveCategory('ALL')}>All</FilterButton>
        <FilterButton active={activeCategory === 'NEWS'} onClick={() => setActiveCategory('NEWS')}>News</FilterButton>
        <FilterButton active={activeCategory === 'MEME'} onClick={() => setActiveCategory('MEME')}>Memes</FilterButton>
      </FilterContainer>
      
      <FeedContainer>
        {/* Ippo newsData-ku bathila filteredData-va map panrom */}
        {filteredData.map((post) => (
          <NewsCard 
            key={post.id}
            id={post.id}
            title={post.title}
            type={post.type}
            snippet={post.snippet}
          />
        ))}
      </FeedContainer>
    </PageContainer>
  );
};

export default Home;