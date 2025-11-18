import React from 'react';

const AboutSection: React.FC = () => {
  return (
    <>
  
   <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8"> 
  <div className="text-center mb-16">
    <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-gray-900">
      Become an AI-Ready <span className="text-green-600"> UI/UX Professional</span>
    </h2>
    <p className="mt-4 max-w-3xl font-semibold mx-auto text-lg text-gray-600">
      This course teaches you the complete UI/UX ecosystem, enhanced with progressive AI integrations.
    </p>
  </div>

  <div className="p-2 sm:p-2 rounded-2xl">
    <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">

      {/* IMAGE SECTION */}
      <div className="relative">
        <div className="absolute top-0 left-0 w-[420px] h-[420px] border-4 border-green-500 rounded-2xl shadow-2xl"></div>

        <img 
          src="./public/images/about.png"  
          alt="About Us"
          className="rounded-2xl w-[420px] h-[420px] object-cover relative border-4 border-green-500 shodow-lg "
        />
      </div>

      {/* TEXT SECTION */}
      <div className="prose prose-lg text-gray-600 prose-strong:text-gray-900 prose-headings:text-gray-900">
        <h3 className="text-2xl md:text-3xl font-extrabold mb-4">
          About<br/><spam className=" text-green-600"> Bigboxx Professional Academy </spam>
        </h3>

        <span className="text-md text-gray-600 font-medium">
          BigBoxx Professional Academy is recognized as one of the most trusted UI UX training institutes in Chandigarh,
          known for blending advanced technology with modern design education.
Our graduates become confident designers who can tackle real-world problems and excel in the competitive digital design industry.
        </span>

        <div>
          <ul className="space-y-3 mt-4">
            <li className="flex items-center gap-3">
              <img width="25" src="https://img.icons8.com/color/48/checkmark--v1.png"/> 
              Industry-oriented curriculum
            </li>

            <li className="flex items-center gap-3">
              <img width="25" src="https://img.icons8.com/color/48/checkmark--v1.png"/> 
              Real project experience
            </li>

            <li className="flex items-center gap-3">
              <img width="25" src="https://img.icons8.com/color/48/checkmark--v1.png"/> 
              Deployment-ready skill building
            </li>

            <li className="flex items-center gap-3">
              <img width="25" src="https://img.icons8.com/color/48/checkmark--v1.png"/> 
              AI-driven workflows
            </li>

            <li className="flex items-center gap-3">
              <img width="25" src="https://img.icons8.com/color/48/checkmark--v1.png"/> 
              Expert-led mentorship
            </li>

            <li className="flex items-center gap-3">
              <img width="25" src="https://img.icons8.com/color/48/checkmark--v1.png"/> 
              Dedicated placement support
            </li>
          </ul>
        </div>

       
      </div>
    </div>
  </div>
</section>

      </>
  );
};

export default AboutSection;