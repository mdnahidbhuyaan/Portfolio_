import React from 'react'
import { SkillsInfo } from '../../constants'
const Skills = () => {
  return (
    <div>
      <section
         id="skills"
    className="py-24 pb-24 px-[12vw] md:px-[7vw] lg:px-[20vw] font-sans bg-skills-gradient clip-path-custom"
      >
        {/* section title */}
        <div className='text-center mb-8'>
          <h2 className='text-3xl sm:text-4xl font-bold text-white'>SKILLS</h2>
       <div className="w-24 h-1 bg-[#8245ec] mx-auto mt-2"></div>
        </div>

      </section>
    </div>
  )
}

export default Skills
