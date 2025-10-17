import React from 'react'
import { motion } from 'framer-motion'

export default function CorporateServices() {

    const animationVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
    };

    const Services = [
        {index:'1',
         h3Span1:'Strategy and ',
         h3Span2:'Advisory',
         h4First:'HR Consultancy',
         h4Second:'Performance Management',
         text1:'Organizational design, workforce planning, frameworks, and policies.',
         text2:'Systems that connect people performance with business goals using KPIs and AI-driven insights.'},
         {index:'2',
         h3Span1:'Talent and',
         h3Span2:'Capability Building',
         h4First:'Recruitment and Talent Solutions',
         h4Second:'L&D Advisory',
         text1:'Competency frameworks, role-based assessments, sustainable pipelines.',
         text2:'Academy design, competency models, linking learning to business KPIs.'},
         {index:'3',
         h3Span1:'Learning Content',
         h3Span2:'and Technology',
         h4First:'Content Development',
         h4Second:'Learning Technologies',
         text1:'Toolkits, blended programs, and scalable resources.',
         text2:'LMS advisory, AI integration, compliance alignment.'},
         {index:'4',
         h3Span1:'Future Readiness',
         h3Span2:'and Innovation',
         h4First:'AI training Programs',
         h4Second:'Innovation Culture',
         text1:'Practical literacy and applied AI for leaders, HR, and managers.',
         text2:'Long-term partnerships embedding creativity and adaptability into organizational DNA.'},
    ]
  return (
    <section className='container-props mb-25'>
        {/* Header  */}
        <motion.div variants={animationVariants}
                           initial="hidden"
                           whileInView="visible"
                           viewport={{ once: true, amount: 0.3}}>
            <h2 className='text-center text-heading font-bold text-4xl mb-15 leading-12'>Services</h2>
        </motion.div>
        
        {/* Big Grid  */}
        <div className='flex flex-col gap-y-5'>
            {/* Card */}
            {Services.map((service,index) => <motion.div variants={animationVariants}
                           initial="hidden"
                           whileInView="visible"
                           viewport={{ once: true, amount: 0.3}}
                           key={index} 
                           className='hover:scale-101 transition duration-300 grid grid-cols-1 items-center lg:grid-cols-3 bg-brand-primary p-10 gap-10 lg:gap-5 rounded-3xl'>
                {/* First Bold Card  */}
                <div className='text-white font-semibold col-span-1 h-20 text-[25px] sm:text-[32px] lg:text-[28px] xl:text-[32px] leading-10 gap-x-5 flex items-center'>
                    <div className='bg-brand-secondary h-full flex items-center justify-center w-12 rounded-3xl'>
                        <span>{service.index}</span>
                    </div>
                    <h3 className='flex flex-col'><span>{service.h3Span1} </span><span>{service.h3Span2}</span></h3>
                </div>
                {/* Two light cards grid  */}
                <div className='flex flex-col lg:flex-row gap-y-5 lg:justify-between lg:col-span-2 '>
                    <div className='text-white lg:w-[40%] lg:h-25'>
                        <h4 className='font-semibold text-base leading-6 mb-1'>{service.h4First}</h4>
                        <p className='font-light text-base leading-6'>{service.text1}</p>
                    </div>
                    <div className='text-white lg:w-[40%] lg:h-25 relative'>
                        <div className='w-full h-[2px] lg:h-full bg-[#344F66]/50 lg:w-[2px] absolute top-0 lg:left-[-40px]'></div>
                        <h4 className='font-semibold text-base leading-6 mb-1 mt-5 lg:mt-0'>{service.h4Second}</h4>
                        <p className='font-light text-base leading-6'>{service.text2}</p>
                    </div>
                </div>
            </motion.div>)}
        </div>
    </section>
  )
}
