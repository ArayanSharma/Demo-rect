import React from 'react'
import Card from '../components/Card'
import Hero from '../components/Hero'

const characters = [
  {
    image:"https://preview.redd.it/i-got-a-question-is-it-possible-to-have-a-mindset-like-v0-fcnh4ty49i791.png?width=640&crop=smart&auto=webp&s=f89a67f0fd3d45db4fd5864a55e6e10da21db7de",
    name: "Monkey D. Luffy",
    description: "Monkey D. Luffy is the main protagonist of the One Piece series...",
    tag: "Protagonist",
  },
  {
    image: "https://fwmedia.fandomwire.com/wp-content/uploads/2025/07/22044800/zoro-one-piece.jpg?width=960&height=540&fit=crop&format=auto&quality=65",
    name: "Roronoa Zoro",
    description: "Roronoa Zoro is the first member to join the Straw Hat Pirates...",
    tag: "Swordsman",
  },
  {
    image: "https://scontent-del2-2.cdninstagram.com/v/t51.82787-15/569196449_17997383501836440_8850891840439004043_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=105&ig_cache_key=Mzc1MDQxNTY2MTY3MTc3NDY1OA%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjE0NDB4MTkyMC5zZHIuQzMifQ%3D%3D&_nc_ohc=YFki0VfMl3MQ7kNvwHGiSVw&_nc_oc=Ado_7mdaGQvn4Uwfi7Y_BMyszZvuXmhExIK1gdFs4morqLwqvV1va4y2HIit8oFcTSItBBS0u2uvraiELQ5MmZf6&_nc_ad=z-m&_nc_cid=0&_nc_zt=23&_nc_ht=scontent-del2-2.cdninstagram.com&_nc_gid=a8sflSZa2QKtar8McJ5DUA&_nc_ss=7a32e&oh=00_Af1dLPD6bQ80wJqsOmGMUupeaAZHWF9-xslwY7mAjNbnEQ&oe=69ED4010",
    name: "Sanji",
    description: "Sanji is the cook of the Straw Hat Pirates and is known for his chivalry...",
    tag: "Cook",
  },

];

const Home = () => {
  return (
    <>
      <Hero />

      <section className="cards-section">
        <div className="section-header">
          <span className="section-eyebrow">Characters</span>
          <h2 className="section-title">Meet the crew</h2>
          <p className="section-sub">
            The legendary Straw Hat Pirates and their stories.
          </p>
        </div>

        <div className="cards-grid">
          {characters.map((char) => (
            <Card
              key={char.name}
              image={char.image}
              name={char.name}
              description={char.description}
              tag={char.tag}
            />
          ))}
        </div>
      </section>
    </>
  );
};

export default Home