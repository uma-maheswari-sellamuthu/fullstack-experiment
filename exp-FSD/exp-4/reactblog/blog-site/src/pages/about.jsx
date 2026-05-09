import React from 'react';
import styled from 'styled-components';

// --- Styled Components ---

const PageContainer = styled.div`
  max-width: 900px;
  margin: 0 auto;
  padding: 4rem 2rem;
  animation: fadeIn 0.8s ease-out;

  @keyframes fadeIn {
    from { opacity: 0; transform: translateY(20px); }
    to { opacity: 1; transform: translateY(0); }
  }
`;

const HeroSection = styled.div`
  text-align: center;
  margin-bottom: 5rem;
`;

const Title = styled.h1`
  font-size: 4rem;
  font-weight: 900;
  background: linear-gradient(135deg, #646cff 0%, #42b883 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  margin-bottom: 1rem;
  letter-spacing: -1px;
`;

const Subtitle = styled.p`
  font-size: 1.2rem;
  color: #9ca3af;
  max-width: 600px;
  margin: 0 auto;
  line-height: 1.6;
`;

// Glassmorphism Card Style
const GlassCard = styled.div`
  /* Inga background-a dark aakki iruken */
  background: rgba(30, 30, 30, 0.8); 
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 16px;
  padding: 2.5rem;
  margin-bottom: 4rem;
  position: relative;
  overflow: hidden;

  &:hover {
    box-shadow: 0 0 30px rgba(100, 108, 255, 0.15);
    border: 1px solid rgba(100, 108, 255, 0.3);
  }
`;

const SectionTitle = styled.h2`
  color: #ffffff;
  font-size: 1.8rem;
  margin-bottom: 1.5rem;
  display: flex;
  align-items: center;
  gap: 10px;

  &::before {
    content: '';
    display: inline-block;
    width: 12px;
    height: 12px;
    background-color: #646cff;
    border-radius: 50%;
  }
`;

const TextContent = styled.p`
  color: #d1d5db;
  font-size: 1.1rem;
  line-height: 1.8;
`;

const TeamGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
`;

const TeamMember = styled.div`
  display: flex;
  align-items: center;
  gap: 1.5rem;
  background: #1a1a1a;
  padding: 1.5rem;
  border-radius: 12px;
  border: 1px solid #2a2a2a;
`;

const Avatar = styled.div`
  width: 70px;
  height: 70px;
  border-radius: 50%;
  background: ${(props) => props.bg || '#333'};
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
  font-weight: bold;
  color: white;
  box-shadow: 0 4px 10px rgba(0,0,0,0.3);
`;

const MemberInfo = styled.div`
  display: flex;
  flex-direction: column;
`;

const MemberName = styled.h3`
  color: #fff;
  margin: 0 0 0.3rem 0;
  font-size: 1.2rem;
`;

const MemberRole = styled.span`
  color: #646cff;
  font-size: 0.9rem;
  font-weight: 600;
`;

// --- Main Component ---

const About = () => {
  return (
    <PageContainer>
      
      {/* Hero Section */}
      <HeroSection>
        <Title>ABOUT PAGES</Title>
        <Subtitle>
          Navigating the chaos of the 2026 web. We read the docs so you don't have to.
        </Subtitle>
      </HeroSection>

      {/* Mission Section (Glass Effect) */}
      <GlassCard>
        <SectionTitle>Our Mission</SectionTitle>
        <TextContent>
          In an era where AI generates 10,000 articles a second and frameworks change every Tuesday, finding signal in the noise is harder than ever. <strong>The Daily Curation</strong> was built to be your human-verified filter. We hand-pick the most critical tech updates, the most useful tutorials, and the funniest memes to keep your sanity intact while compiling.
        </TextContent>
      </GlassCard>

      {/* Team Section */}
      <div style={{ color: '#d1d5db', marginBottom: '4rem' }}>
        <SectionTitle>Meet The Curators</SectionTitle>
        <TeamGrid>
          
          {/* Human Curator */}
          <TeamMember>
            <Avatar bg="linear-gradient(135deg, #646cff 0%, #a464ff 100%)">H</Avatar>
            <MemberInfo>
              <MemberName>Yuvaraj</MemberName>
              <MemberRole>Leader of daily news</MemberRole>
            </MemberInfo>
          </TeamMember>

          {/* AI Curator */}
          <TeamMember>
            <Avatar bg="linear-gradient(135deg, #42b883 0%, #35495e 100%)">Y</Avatar>
            <MemberInfo>
              <MemberName>yadav</MemberName>
              <MemberRole>news uploader</MemberRole>
            </MemberInfo>
          </TeamMember>

        </TeamGrid>
      </div>

    </PageContainer>
  );
};

export default About;